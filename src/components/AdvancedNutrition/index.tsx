import React, {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

export type ContentPanelName = "advanced" | "therapeutic"

type Slot = {
  panels: Record<ContentPanelName, ReactNode | null>
  setPanel: (name: ContentPanelName, id: string, node: ReactNode | null) => void
  useTabPanel: boolean
  setUseTabPanel: (next: boolean) => void
}

const PageContentTabsContext = createContext<Slot | null>(null)

function renderPanel(entries: Map<string, ReactNode>): ReactNode {
  if (!entries.size) return null
  return Array.from(entries, ([id, node]) => <React.Fragment key={id}>{node}</React.Fragment>)
}

export function AdvancedNutritionProvider({
  children,
}: {
  children: ReactNode
}): ReactNode {
  const [entries, setEntries] = useState<Record<ContentPanelName, Map<string, ReactNode>>>(() => ({
    advanced: new Map(),
    therapeutic: new Map(),
  }))
  const [useTabPanel, setUseTabPanel] = useState(false)
  const setPanel = useMemo(
    () => (name: ContentPanelName, id: string, node: ReactNode | null) => {
      setEntries((previous) => {
        const panel = previous[name]
        if (node === null ? !panel.has(id) : panel.get(id) === node) return previous
        const nextPanel = new Map(panel)
        if (node === null) nextPanel.delete(id)
        else nextPanel.set(id, node)
        return {...previous, [name]: nextPanel}
      })
    },
    [],
  )
  const panels = useMemo(() => ({
    advanced: renderPanel(entries.advanced),
    therapeutic: renderPanel(entries.therapeutic),
  }), [entries])
  const value = useMemo(
    () => ({panels, setPanel, useTabPanel, setUseTabPanel}),
    [panels, setPanel, useTabPanel],
  )
  return (
    <PageContentTabsContext.Provider value={value}>
      {children}
    </PageContentTabsContext.Provider>
  )
}

export function usePageContentTabs(): Slot | null {
  return useContext(PageContentTabsContext)
}

/** @deprecated Prefer usePageContentTabs; kept so existing imports keep working. */
export function useAdvancedNutritionSlot(): {
  content: ReactNode | null
  setContent: (node: ReactNode | null) => void
  useTabPanel: boolean
  setUseTabPanel: (next: boolean) => void
} | null {
  const slot = useContext(PageContentTabsContext)
  if (!slot) return null
  return {
    content: slot.panels.advanced,
    setContent: (node) => slot.setPanel("advanced", "legacy", node),
    useTabPanel: slot.useTabPanel,
    setUseTabPanel: slot.setUseTabPanel,
  }
}

function NamedTabPanel({
  name,
  children,
  tabOnly = false,
}: {
  tabOnly?: boolean
  name: ContentPanelName
  children?: ReactNode
}): ReactNode {
  const slot = useContext(PageContentTabsContext)
  const id = useId()
  const setPanel = slot?.setPanel
  useLayoutEffect(() => {
    if (!setPanel) return
    setPanel(name, id, children ?? null)
    return () => setPanel(name, id, null)
  }, [children, id, name, setPanel])
  if (tabOnly) return null
  if (!slot || slot.useTabPanel) return slot ? null : <>{children}</>
  return <>{children}</>
}

export default function AdvancedNutrition({
  children,
  tabOnly = false,
}: {
  children?: ReactNode
  tabOnly?: boolean
}): ReactNode {
  return <NamedTabPanel name="advanced" tabOnly={tabOnly}>{children}</NamedTabPanel>
}

export function TherapeuticAreaResearch({
  children,
}: {
  children?: ReactNode
}): ReactNode {
  return <NamedTabPanel name="therapeutic">{children}</NamedTabPanel>
}
