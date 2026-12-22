const siteRelativePermalink = require('../../utils/siteRelativePermalink');

module.exports = async function myPlugin(context, options) {
  // ...
  return {
    name: 'category-listing',
    async loadContent() {
    },
    async contentLoaded({ content, actions }) {
    },
    async allContentLoaded({ actions, allContent }) {
      const { setGlobalData, createData } = actions;
      const allVersions = allContent['docusaurus-plugin-content-docs']['default']['loadedVersions'];
      for (const version of allVersions) {
        const docs = version.docs;

        //console.log(JSON.stringify(docs));

        // build the mapping of tags to docs
        const tagToDocMap = {};
        docs.forEach(doc => {
          const tagNames = doc.tags.map(t => t.label);
          tagNames.forEach(tn => {
            const collection = tagToDocMap[tn] ?? [];

            const permalink = siteRelativePermalink(doc.permalink);
            const shortForm = {
              title: doc.title,
              permalink,
              description: doc.description,
              order: doc.sidebarPosition ?? 0,
              tags: doc.tags,
              frontMatter: doc.frontMatter,
            }

            // Check if this document is already in the collection (deduplicate by permalink)
            const exists = collection.some(existing => existing.permalink === permalink);
            if (!exists) {
              collection.push(shortForm);
            }
            tagToDocMap[tn] = collection;
          })
        });

        // add the mapping to global data
        setGlobalData(tagToDocMap)
        const foods = [...new Map(Object.values(tagToDocMap).flat()
          .filter(doc => doc.permalink.includes('/foods/'))
          .map(doc => [doc.permalink, doc])).values()];
        const {projectRecipePresentation} = await import('./recipe-presentation-artifact.mjs');
        const normalizedDocs = docs.map(doc => ({...doc, permalink: siteRelativePermalink(doc.permalink)}));
        if (version === allVersions[0]) {
          const {registerPatternPages} = await import('./dietary-pattern-pages.mjs');
          await registerPatternPages(context.siteDir, normalizedDocs, actions);
        }
        const projection = projectRecipePresentation(context.siteDir, normalizedDocs, foods);
        await createData('recipe-presentation.json', JSON.stringify(projection));
        const {projectFoodPresentation} = await import('./food-presentation-artifact.mjs');
        await createData('food-presentation.json', JSON.stringify(projectFoodPresentation(context.siteDir, normalizedDocs)));
      }
    },
    /* other lifecycle API */
  };
};