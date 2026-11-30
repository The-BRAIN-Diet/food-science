import {useId, useState} from 'react';
import Translate from '@docusaurus/Translate';

export default function EmailReveal({localPart, domain}: {localPart: string; domain: string}) {
  const id = useId();
  const [address, setAddress] = useState('');

  return (
    <div>
      <button
        type="button"
        className="button button--secondary"
        aria-expanded={Boolean(address)}
        aria-controls={id}
        onClick={() => setAddress(address ? '' : [localPart, domain].join('@'))}
      >
        {address
          ? <Translate id="privacy.email.hide">Hide privacy email address</Translate>
          : <Translate id="privacy.email.show">Show privacy email address</Translate>}
      </button>
      <p id={id} hidden={!address}>
        {address && <a href={`mailto:${address}`}>{address}</a>}
      </p>
    </div>
  );
}
