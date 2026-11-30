import {useState} from 'react';
import Translate from '@docusaurus/Translate';

export default function EmailReveal({localPart, domain}: {localPart: string; domain: string}) {
  const [address, setAddress] = useState('');

  return (
    <details
      className="brs-fm-hub-item"
      onToggle={event => setAddress(event.currentTarget.open ? [localPart, domain].join('@') : '')}
    >
      <summary className="brs-fm-hub-summary">
        <span className="brs-fm-hub-chevron" aria-hidden="true" />
        <Translate id="privacy.email.show">Show privacy email address</Translate>
      </summary>
      <div className="brs-fm-hub-panel">
        {address && <a href={`mailto:${address}`}>{address}</a>}
      </div>
    </details>
  );
}
