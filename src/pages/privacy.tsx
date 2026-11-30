import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import EmailReveal from '../components/EmailReveal';

export default function Privacy() {
  const {siteConfig} = useDocusaurusContext();
  const parts = siteConfig.customFields?.privacyEmailParts;
  const [localPart, domain] = Array.isArray(parts) ? parts : [];

  return (
    <Layout title="Privacy Policy" description="How The BRAIN Diet handles information from its enquiry and training forms.">
      <main className="container training-interest" data-brs="1">
        <h1>Privacy Policy</h1>
        <p>The BRAIN Diet Limited (UK company number 16886759) is responsible for the personal data you submit through our Contact and BRAIN training interest forms.</p>

        <h2>How we use your information</h2>
        <ul>
          <li><strong>Enquiries.</strong> We use your name, email address, organisation if supplied, enquiry category and message to handle and respond to your enquiry. Sending an enquiry does not subscribe you to marketing communications.</li>
          <li><strong>Training interest.</strong> With your consent, we use your email address and any optional information you provide to send you updates about BRAIN training. When you arrive from a Scientific Lesson, we record the originating page and lesson ID to understand which topics prompt interest.</li>
        </ul>
        <p>Netlify processes form submissions on our behalf.</p>

        <h2>Exercising your data protection rights</h2>
        <p>You can ask to access, correct or delete your personal data, or to restrict or object to its use where applicable. You can withdraw consent to receive training updates at any time.</p>
        {typeof localPart === 'string' && localPart && typeof domain === 'string' && domain && (
          <EmailReveal localPart={localPart} domain={domain} />
        )}
        <p>You can also use our <Link to="/contact/">Contact form</Link> and choose <strong>Privacy and data protection</strong>. This route works without the email reveal.</p>
        <p>You can raise a concern with the UK Information Commissioner’s Office. <a href="https://ico.org.uk/make-a-complaint/">How to make a complaint</a>.</p>
      </main>
    </Layout>
  );
}
