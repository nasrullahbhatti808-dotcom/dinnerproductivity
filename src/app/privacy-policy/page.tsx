import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Dinner Productivity handles information submitted through this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="page-section">
      <div className="container narrow">
        <span className="eyebrow">Your information</span>
        <h1>Privacy Policy</h1>
        <p className="page-intro">This page describes how Dinner Productivity handles information you choose to submit through our website.</p>
        <h2>Information you provide</h2>
        <p>If you use our contact form, we may collect your name, email address, subject, and message so we can review and respond to your inquiry.</p>
        <h2>How information is used</h2>
        <p>Information submitted through the contact form is used to respond to messages, manage website feedback, and help maintain the website. We do not ask you to submit sensitive personal or financial information.</p>
        <h2>Storage and service providers</h2>
        <p>Contact form messages may be stored using our database provider, Supabase. Website hosting and delivery may be provided by Vercel. These providers process data as needed to provide their services.</p>
        <h2>Retention and your choices</h2>
        <p>We retain contact messages for as long as reasonably needed to handle the inquiry and maintain business records. You may contact us to request access to or deletion of information you submitted, subject to applicable requirements.</p>
        <h2>Website publishing and images</h2>
        <p>Articles published on this website may include text and images uploaded by the site administrator. Administrative sign-in and article content are managed through Supabase services. Public visitors can view published articles; private draft content is not intended to be publicly accessible.</p>
        <h2>Cookies and analytics</h2>
        <p>This starter website does not intentionally include advertising cookies or analytics scripts. If analytics, advertising, or other tracking tools are added later, this policy should be updated before they are activated.</p>
        <h2>Contact</h2>
        <p>For privacy questions, please use our <a className="text-link" href="/contact-us">Contact Us</a> page.</p>
        <p><em>Last updated: December 3, 2026. Please review and customize this policy for your business and applicable laws before launch.</em></p>
      </div>
    </section>
  );
}
