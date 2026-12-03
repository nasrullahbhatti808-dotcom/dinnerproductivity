import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Dinner Productivity and our practical approach to easier dinner planning and calmer evening routines.",
};

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container narrow">
        <span className="eyebrow">About Dinner Productivity</span>
        <h1>Helping make the everyday dinner routine feel easier.</h1>
        <p className="page-intro">Dinner Productivity is a resource for people who want to spend less energy managing dinner and more time enjoying the evening.</p>
        <h2>Why we are here</h2>
        <p>Weeknight dinner can involve many small jobs: deciding what to make, checking what is in the kitchen, shopping, preparing ingredients, cooking, and cleaning up. When those jobs are handled at the last minute, they can make an already full day feel even busier.</p>
        <p>We share simple planning ideas and repeatable routines that help make these tasks more manageable. Our goal is not to make every evening perfectly organized. It is to help you find a practical approach that fits your household and can change when life changes.</p>
        <h2>Our approach</h2>
        <div className="values-grid">
          <article><h3>Useful over complicated</h3><p>We focus on clear ideas you can try without needing a major lifestyle change.</p></article>
          <article><h3>Flexible by design</h3><p>Plans should leave room for busy days, unexpected changes, and different energy levels.</p></article>
          <article><h3>Progress over perfection</h3><p>One prepared ingredient or one planned meal can be a worthwhile improvement.</p></article>
        </div>
        <h2>What you will find here</h2>
        <p>Explore dinner planning methods, evening reset ideas, time-saving routines, and productivity recipes that break a useful habit into small steps. Content is designed to be approachable and adaptable, whether you cook for yourself, a family, or a shared household.</p>
        <p>Thank you for visiting Dinner Productivity. We hope our ideas help create a little more breathing room in your evenings.</p>
        <Link className="button button-primary" href="/productivity-recipes">Explore Productivity Recipes</Link>
      </div>
    </section>
  );
}
