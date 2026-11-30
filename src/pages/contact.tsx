import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

const formName = 'brain-enquiries';
const categories = [
  ['research', 'Research collaboration'],
  ['partnerships', 'Professional partnerships'],
  ['training', 'Training'],
  ['investment', 'Investment'],
  ['media', 'Media'],
  ['scientific-feedback', 'Scientific feedback'],
  ['privacy', 'Privacy and data protection'],
  ['general', 'General enquiries'],
];

export default function Contact() {
  const {siteConfig} = useDocusaurusContext();
  const live = siteConfig.customFields?.enquiryEnabled === true;

  return (
    <Layout title="Contact" description="Send an enquiry to The BRAIN Diet.">
      {!live && <Head><meta name="robots" content="noindex, nofollow" /></Head>}
      <main className="container training-interest" data-brs="1">
        <h1>Contact</h1>
        <p>Send your enquiry to The BRAIN Diet using the form below.</p>
        {!live && <p id="contact-preview" className="training-interest-status">This preview does not accept submissions.</p>}
        <form
          name={live ? formName : undefined}
          method={live ? 'POST' : undefined}
          data-netlify={live ? 'true' : undefined}
          netlify-honeypot={live ? 'bot-field' : undefined}
          aria-describedby={live ? 'contact-privacy' : 'contact-preview'}
        >
          {live && <>
            <input type="hidden" name="form-name" value={formName} />
            <p hidden><label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
          </>}
          <fieldset disabled={!live} className="training-interest-fields">
            <legend>Enquiry</legend>
            <label>Name <input name="name" autoComplete="name" maxLength={150} required /></label>
            <label>Email address <input type="email" name="email" autoComplete="email" required /></label>
            <label>Organisation (optional) <input name="organisation" autoComplete="organization" maxLength={150} /></label>
            <label>
              Enquiry category
              <select name="category" defaultValue="" required>
                <option value="" disabled>Select a category</option>
                {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label>Message <textarea name="message" rows={6} maxLength={5000} required /></label>
            <button className="button button--primary" type={live ? 'submit' : 'button'} disabled={!live}>Send enquiry</button>
          </fieldset>
        </form>
        <section id="contact-privacy">
          <h2>Privacy</h2>
          {live ? (
            <p>The BRAIN Diet Limited uses the information you submit to handle and respond to your enquiry. Netlify processes submissions on our behalf. Sending an enquiry does not subscribe you to marketing communications.</p>
          ) : (
            <p>This preview does not collect or store enquiry details.</p>
          )}
          <p>For information about how we handle your personal data and how to exercise your rights, please see our <Link to="/privacy/">Privacy Policy</Link>.</p>
        </section>
      </main>
    </Layout>
  );
}
