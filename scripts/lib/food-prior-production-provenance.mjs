import fs from 'node:fs';
import {verify} from 'node:crypto';

export const historicalRevision = '9c122d87ec9579089dcb4462840720d792306a29';
const deployId = '6b28146f9b053982f9882539';
const recordUrl = new URL('../../system/food-prior-production-provenance.json', import.meta.url);
// This one-time key attests the observed export. It grants no candidate approval.
const publicKey = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAf16gMGxhHavNiZRfD6/gHjhb8XWqDGnbFIRjJBrBxqE=
-----END PUBLIC KEY-----
`;

export function readHistoricalProvenance(envelope = JSON.parse(fs.readFileSync(recordUrl, 'utf8'))) {
  const {payload, signature} = envelope;
  if (typeof payload !== 'string' || typeof signature !== 'string' ||
      !verify(null, Buffer.from(payload), publicKey, Buffer.from(signature, 'base64'))) {
    throw Error('FP-01: historical production provenance signature is invalid');
  }
  const record = JSON.parse(payload);
  if (record.version !== 1 || record.purpose !== 'historical-netlify-export' ||
      record.revision !== historicalRevision || record.deployId !== deployId) {
    throw Error('FP-01: unexpected historical production provenance identity');
  }
  return record;
}
