import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

const formName = 'brain-training-interest';

export default function TrainingInterest(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const live = siteConfig.customFields?.trainingInterestEnabled === true;

  const {search} = useLocation();
  const source = new URLSearchParams(search);
  const pm = source.get('pm') || '';
  const lesson = source.get('lesson') || '';
  const hasSource = /^BRS(?:[1-6]|X)-FM[0-9]{1,2}-PM[0-9]{1,2}$/.test(pm) &&
    /^F[0-9]{1,3}-L[0-9]{1,3}$/.test(lesson);

  return (
    <Layout title="BRAIN training interest" description="Register interest in updates about BRAIN training.">
      {!live && <Head><meta name="robots" content="noindex, nofollow" /></Head>}
      <main className="container training-interest" data-brs="1">
        <h1>BRAIN training interest</h1>
        <p>{live ? 'Leave your email to receive updates about BRAIN training and how to take part.' : 'Preview how you could register interest in the BRAIN training programme.'}</p>
        <p id="training-interest-status" className="training-interest-status">
          {live ? 'Signing up expresses interest. It does not enrol you in a programme.' : 'This form preview is inactive. No details can be submitted.'}
        </p>
        <form
          name={live ? formName : undefined}
          method={live ? 'POST' : undefined}
          data-netlify={live ? 'true' : undefined}
          netlify-honeypot={live ? 'bot-field' : undefined}
          aria-describedby="training-interest-status training-interest-privacy"
        >
          {live && <>
            <input type="hidden" name="form-name" value={formName} />
            <input type="hidden" name="source-pm" value={hasSource ? pm : ''} />
            <input type="hidden" name="source-lesson" value={hasSource ? lesson : ''} />
            <input type="hidden" name="consent-version" value="training-updates-v1" />
            <p hidden><label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
          </>}
          <fieldset disabled={!live} className="training-interest-fields">
            <legend>{live ? 'Register interest' : 'Interest form preview'}</legend>
            <label>
              Email address
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              First name (optional)
              <input type="text" name="first-name" autoComplete="given-name" maxLength={100} />
            </label>
            <label>
              Professional background (optional)
              <textarea name="professional-background" rows={3} maxLength={500} />
            </label>
            <label className="training-interest-consent">
              <input type="checkbox" name="training-consent" value="yes" required />
              <span>I agree to receive emails about BRAIN training. I can withdraw my consent at any time.</span>
            </label>
            <button className="button button--primary" type={live ? 'submit' : 'button'} disabled={!live}>Register interest</button>
          </fieldset>
        </form>
        <section id="training-interest-privacy">
          <h2>Privacy</h2>
          {live ? (
            <p>The BRAIN Diet Company Ltd uses the information you submit to manage training interest and email you about BRAIN training. Netlify processes submissions on our behalf. If you came from a Scientific Lesson, we also record its ID and the originating page to understand which topics prompt interest. To withdraw consent or exercise your data protection rights, see our <Link to="/privacy/">Privacy Policy</Link>.</p>
          ) : (
            <p>This preview does not accept or store names, email addresses or professional background. See our <Link to="/privacy/">Privacy Policy</Link>.</p>
          )}
        </section>
      </main>
    </Layout>
  );
}
