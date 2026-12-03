import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Dinner Productivity with questions, feedback, or ideas about dinner planning and evening routines.",
};

export default function ContactPage() {
  return (
    <section className="page-section">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="eyebrow">Get in touch</span>
          <h1>We would love to hear from you.</h1>
          <p className="page-intro">Have a question, a suggestion, or a productivity recipe that works well in your home? Send us a message using the form.</p>
          <div className="contact-note"><h2>What can you contact us about?</h2><p>Website feedback, content suggestions, collaboration inquiries, or questions about the ideas shared on Dinner Productivity.</p><p>We aim to make our content clear, helpful, and relevant to everyday routines.</p></div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
