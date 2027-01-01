import { constructMetadata } from '@/lib/seo';

export const metadata = constructMetadata({
  title: 'Privacy Policy',
  description: 'How Green World Holidays handles website enquiries and optional analytics.',
  url: '/privacy',
});

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-gray-800 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-gray-900">Privacy Policy</h1>
      <p className="mt-5 leading-7">This policy explains how Green World Holidays uses information on greenworldholidays.in.</p>
      <h2 className="mt-8 text-2xl font-semibold text-gray-900">Travel and rental enquiries</h2>
      <p className="mt-3 leading-7">
        When you send an enquiry, we use the contact details and trip information you choose to provide
        to respond, prepare a quote and follow up about your trip.
        If you contact us through WhatsApp, your use of WhatsApp is subject to its own privacy terms.
      </p>
      <h2 className="mt-8 text-2xl font-semibold text-gray-900">Website analytics</h2>
      <p className="mt-3 leading-7">
        If you allow analytics cookies, Google Analytics uses cookies and similar identifiers to help us
        understand visits, traffic sources, device types and how people interact with the website.
        We use this information to improve the website. You can allow or decline analytics cookies
        and change your choice at any time under Analytics preferences in the footer.
      </p>
      <p className="mt-3 leading-7">
        <a className="font-semibold text-emerald-800 underline" href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites or apps that use its services</a>
      </p>
      <h2 className="mt-8 text-2xl font-semibold text-gray-900">Contact</h2>
      <p className="mt-3 leading-7">
        For questions about this policy or your information, contact
        {' '}<a className="font-semibold text-emerald-800 underline" href="mailto:greenworldholidays@gmail.com">greenworldholidays@gmail.com</a>.
      </p>
    </section>
  );
}
