import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Write for Us: Dinner, Meals, Recipes & Food Guest Posts",
  description:
    "Write for us about dinner, meals, recipes, cooking, food and meal prep. Submit original guest post ideas and share practical advice with Dinner Productivity.",
  alternates: { canonical: "https://dinnerproductivity.com/write-for-us" },
  openGraph: {
    type: "website",
    url: "https://dinnerproductivity.com/write-for-us",
    title: "Write for Us: Dinner, Meals, Recipes & Food Guest Posts",
    description:
      "Share original dinner ideas, recipes, meal planning advice and practical cooking tips with Dinner Productivity.",
  },
};

const topicGroups = [
  {
    title: "Dinner ideas and family meals",
    description:
      "Help readers answer the everyday question of what to make for dinner. We welcome practical ideas for weeknight dinners, family meals, easy homemade dishes, budget-conscious menus and meals for busy schedules.",
    examples: ["Easy dinner ideas", "Weeknight dinner planning", "Family dinner routines", "Budget-friendly meals", "One-pot dinner inspiration"],
  },
  {
    title: "Recipes and food preparation",
    description:
      "Share original recipes and useful food guides that make cooking easier to understand. Explain ingredients, preparation steps, cooking methods and suitable substitutions clearly so readers can follow your advice with confidence.",
    examples: ["Original dinner recipes", "Simple homemade meals", "Ingredient guides", "Recipe substitutions", "Beginner-friendly cooking"],
  },
  {
    title: "Meal planning and meal prep",
    description:
      "Show readers how to organize meals before the busiest part of the day. We consider realistic weekly meal plans, grocery planning, preparation schedules, planned leftovers and safe food storage practices.",
    examples: ["Weekly meal planning", "Meal prep for beginners", "Grocery list organization", "Preparing ingredients ahead", "Using leftovers thoughtfully"],
  },
  {
    title: "Cooking tips and kitchen organization",
    description:
      "Contribute practical advice that helps readers work more comfortably in the kitchen. Useful subjects include cooking techniques, kitchen layouts, pantry organization, time-saving habits and reducing avoidable food waste.",
    examples: ["Cooking tips", "Kitchen organization", "Pantry management", "Kitchen productivity", "Food waste reduction"],
  },
];

const faqs = [
  ["Can I write for your dinner blog?", "Yes. We consider original, useful articles about dinner ideas, meals, recipes, cooking, meal planning, meal preparation and kitchen productivity."],
  ["Do you accept dinner guest posts?", "We review relevant dinner guest post proposals that offer practical ideas, clear explanations and genuine value for readers. Sending a proposal does not guarantee publication."],
  ["Can I submit a recipe guest post?", "Yes. Recipe submissions should be original and include a clear ingredient list, preparation steps, cooking instructions and helpful notes where appropriate."],
  ["Do you accept meal planning and meal prep articles?", "Yes. We welcome realistic guides about weekly meal plans, grocery organization, preparing ingredients ahead, planned leftovers and manageable cooking routines."],
  ["Can beginners contribute?", "Yes. Professional writing experience is not essential, but submissions must be well researched, clearly written, original and useful to our readers."],
  ["Can I include links in my article?", "You may identify relevant sources or references in your proposal. All links are reviewed for relevance, usefulness and editorial suitability. We do not promise to publish submitted links."],
  ["Do you publish promotional or sponsored articles?", "Our priority is helpful editorial content. Promotional requests are reviewed separately and must be transparent, relevant and consistent with our editorial standards."],
  ["How long should an article be?", "There is no fixed word count for every subject. Write enough to answer the reader's question thoroughly, and remove repetition or filler."],
  ["Can I send an idea before writing the full article?", "Absolutely. We recommend sending a proposed title and short outline first, particularly if you are unsure whether the topic fits our website."],
  ["Will every submission be published?", "No. We review each proposal for originality, accuracy, usefulness, relevance and editorial fit. We may decline or request changes to a submission."],
  ["Can I submit an article already published elsewhere?", "We prefer original, unpublished work. Please tell us if any part of your proposed article has appeared elsewhere; duplicate submissions may be declined."],
  ["How do I send my contribution?", "Use our Contact Us page to send your name, proposed title, short outline and article draft or proposal. Choose a clear subject such as 'Dinner Guest Post Proposal'."],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function WriteForUsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="write-hero">
        <div className="container write-hero-grid">
          <div>
            <span className="eyebrow">CONTRIBUTE TO DINNER PRODUCTIVITY</span>
            <h1>Write for Us: Share Your <em>Dinner Ideas</em>, Recipes & Cooking Knowledge</h1>
            <p className="write-intro">Have practical advice about dinner, meals, recipes, meal planning or kitchen productivity? Dinner Productivity welcomes original article proposals from writers, home cooks and contributors who want to help make everyday cooking more manageable.</p>
            <div className="button-row">
              <Link className="button button-primary" href="/contact-us?subject=Guest%20Post%20Proposal">Submit an Article Idea</Link>
              <a className="button button-secondary" href="#topics">Explore Accepted Topics</a>
            </div>
            <p className="write-hero-note">Original ideas · Helpful information · Reader-first articles</p>
          </div>
          <div className="write-infographic" aria-label="Illustration of the four stages of a productive dinner routine">
            <div className="infographic-heading"><span>THE DINNER FLOW</span><b>Four practical stages</b></div>
            <div className="flow-track">
              <div className="flow-step flow-step-one"><span className="flow-icon">▤</span><div><b>Plan</b><small>Choose the meal</small></div><i>01</i></div>
              <div className="flow-connector" />
              <div className="flow-step flow-step-two"><span className="flow-icon">✳</span><div><b>Prepare</b><small>Organize ingredients</small></div><i>02</i></div>
              <div className="flow-connector" />
              <div className="flow-step flow-step-three"><span className="flow-icon">♨</span><div><b>Cook</b><small>Follow a clear routine</small></div><i>03</i></div>
              <div className="flow-connector" />
              <div className="flow-step flow-step-four"><span className="flow-icon">✓</span><div><b>Reset</b><small>Make tomorrow easier</small></div><i>04</i></div>
            </div>
            <p className="infographic-foot">We publish ideas that help readers make each step simpler.</p>
          </div>
        </div>
      </section>

      <section className="section write-section">
        <div className="container write-content narrow">
          <span className="eyebrow">WRITE FOR US · DINNER · MEALS · RECIPES</span>
          <h2>Contribute Useful Ideas to a Practical Food and Cooking Blog</h2>
          <p>Dinner is part of everyday life, but deciding what to cook, checking ingredients and coordinating preparation can take more thought than expected. A clear recipe, a realistic meal plan or a small kitchen habit can make that routine easier. Dinner Productivity shares practical information to help readers plan meals, prepare food, cook with confidence and organize their kitchens.</p>
          <p>We invite contributors who can explain useful ideas in a friendly, straightforward way. You might be a food writer, an enthusiastic home cook, a recipe developer or someone who has developed a helpful approach to weekly meal planning. What matters most is that your contribution is original, accurate and genuinely useful to the people reading it.</p>
          <p>If you are searching for <strong>write for us dinner</strong>, <strong>write for us meals</strong>, <strong>write for us recipes</strong>, or an opportunity to contribute to a dinner and cooking blog, explore our topic areas and submission guidelines below.</p>

          <h2 id="topics">Topics We Accept for Guest Contributions</h2>
          <p>Our editorial focus is on everyday meals and the systems that make cooking more manageable. We consider detailed how-to guides, original recipes, practical explainers, planning advice and useful kitchen tips. Each topic should have a clear purpose and answer a question readers may genuinely have.</p>
          <div className="topic-card-grid">
            {topicGroups.map((group, index) => (
              <article className="topic-card" key={group.title}>
                <span className="topic-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="topic-tags">{group.examples.map((example) => <span key={example}>{example}</span>)}</div>
              </article>
            ))}
          </div>

          <h2>Write for Us Dinner: Share Practical Dinner Ideas</h2>
          <p>Dinner planning can be challenging when schedules change, ingredients run low or household members want different meals. We welcome articles that help readers find realistic dinner inspiration and make a workable plan. Consider writing about quick dinner ideas for busy evenings, family dinner routines, affordable homemade meals, one-pot meal inspiration, planning dinners around ingredients already available or building a flexible weekly dinner menu.</p>
          <p>A strong dinner article goes beyond a list of meal names. Explain who the ideas may suit, what makes them practical and how a reader can adapt the suggestions. If you share a recipe, include clear quantities and instructions. If you share a planning method, show how someone could put it into practice.</p>

          <h2>Write for Us Meals: Meal Planning and Everyday Menus</h2>
          <p>Meal planning content can help readers organize grocery shopping, use ingredients thoughtfully and avoid making every meal decision at the last minute. We consider articles about weekly meal planning, family meal schedules, planning meals on a budget, choosing recipes for different days, building a grocery list and creating a flexible menu for a busy household.</p>
          <p>Useful contributions explain a repeatable process. For example, you could show how to review the week ahead, check the pantry and refrigerator, select meals that suit available time, and create a focused shopping list. Avoid presenting one routine as the only solution; households have different schedules, budgets, preferences and cooking facilities.</p>

          <h2>Write for Us Recipes: Submit Original Recipe Articles</h2>
          <p>We welcome original recipes that readers can understand and prepare using clear instructions. Suitable subjects include easy dinner recipes, simple homemade meals, family-friendly dishes, vegetarian meal ideas, quick lunches, beginner-friendly cooking and recipes that make good use of common ingredients.</p>
          <p>When submitting a recipe, include an accurate ingredient list, preparation steps, cooking instructions and any important equipment or timing notes. Explain unfamiliar techniques and identify optional substitutions clearly. Do not make unsupported nutrition or health claims. If a recipe needs special handling or food-safety care, include responsible guidance and refer to reliable sources where appropriate.</p>

          <h2>Food Write for Us: Ingredient Guides and Food Preparation</h2>
          <p>Food writing can also help readers understand ingredients and everyday preparation. We consider practical guides about ingredient selection, pantry staples, storing food safely, using leftovers, organizing grocery shopping, planning meals around seasonal produce and reducing avoidable food waste. Keep advice accurate and specific, and distinguish personal preference from established food-safety information.</p>

          <h2>Meal Prep Write for Us: Preparation That Fits Real Life</h2>
          <p>Meal prep does not need to mean preparing every meal for an entire week in one session. Readers may benefit from smaller ideas, such as washing and storing suitable produce, portioning ingredients, preparing a sauce, planning a batch-cooked component or organizing the tools needed for the next day's dinner. We welcome articles that explain which tasks can be done ahead, how to store prepared food safely and how to keep a preparation routine realistic.</p>

          <h2>Cooking Write for Us: Tips, Techniques and Kitchen Skills</h2>
          <p>Clear cooking guidance can help beginners become more comfortable and experienced home cooks refine their routines. Consider explaining basic cooking methods, preparation techniques, how to read a recipe, ways to organize a cooking station, common cooking mistakes and how to coordinate several parts of a meal. Articles should be practical and easy to follow rather than overly technical without explanation.</p>

          <h2>Family Meals, Healthy Meal Ideas and Kitchen Productivity</h2>
          <p>We also consider useful articles about family meal planning, meals for busy households, organizing shared cooking responsibilities, preparing varied everyday menus and making better use of kitchen space. General healthy-meal content should be balanced and responsible. We do not accept extreme diet advice, unsupported medical claims or promises that a particular food will treat or prevent a health condition.</p>
          <p>Kitchen productivity topics may include pantry organization, grocery planning, food storage basics, setting up a practical cooking area, reducing repeated tasks and creating a simple kitchen reset routine. Focus on improvements that readers can adapt to their own homes rather than assuming everyone has the same equipment, budget or amount of free time.</p>

          <h2>Guest Post Guidelines and Editorial Requirements</h2>
          <p>Every article published on Dinner Productivity should help readers. We review submissions for originality, accuracy, relevance, clarity and editorial fit. Please read the following guidelines before sending a proposal.</p>
          <div className="guideline-list">
            <article><b>Original work</b><p>Submit content written specifically for consideration by Dinner Productivity. Do not copy another article, lightly rewrite existing content or submit duplicate material published elsewhere.</p></article>
            <article><b>Useful depth</b><p>Answer the topic thoroughly, include relevant examples and explain steps that a reader may not know. Avoid filler, repeated keyword phrases and generic paragraphs that do not move the article forward.</p></article>
            <article><b>Clear structure</b><p>Use a descriptive title, logical H2 and H3 headings, concise paragraphs and a sensible order. Lists and tables are welcome when they make instructions easier to use.</p></article>
            <article><b>Accurate information</b><p>Check ingredient quantities, recipe steps, cooking details and factual statements. Support important claims with trustworthy references and identify personal opinions as such.</p></article>
            <article><b>Relevant links</b><p>Include only links that help readers understand the subject. We review every external link and may remove links that are irrelevant, misleading, overly promotional or unsuitable for the article.</p></article>
            <article><b>Images and permissions</b><p>Only provide photographs, illustrations or graphics that you created or have permission to use. Identify image sources and do not submit copyrighted images without authorization.</p></article>
            <article><b>Editorial review</b><p>We may edit accepted content for clarity, formatting, accuracy and style. We may request revisions or decline a submission. Sending an article does not guarantee publication, a backlink or a particular publication date.</p></article>
          </div>

          <h2>How to Submit a Guest Post or Article Idea</h2>
          <p>Start by choosing a subject that fits our website and offers a clear benefit to readers. Before writing the full article, you can send a proposed title and a short outline so our team can consider whether the subject is suitable. If you already have a completed draft, you may submit it for review.</p>
          <div className="submission-steps">
            <div><span>1</span><section><b>Choose a focused topic</b><p>Select a dinner, meal, recipe, cooking, food preparation or kitchen productivity subject.</p></section></div>
            <div><span>2</span><section><b>Prepare a title and outline</b><p>Tell us what the article will cover and what readers will learn from it.</p></section></div>
            <div><span>3</span><section><b>Include contributor details</b><p>Add your name, a short author biography and any relevant experience or original work samples.</p></section></div>
            <div><span>4</span><section><b>Send your proposal</b><p>Use our contact page and choose a clear subject such as “Dinner Guest Post Proposal” or “Recipe Article Submission”.</p></section></div>
          </div>
          <p>Our team reviews proposals and responds when a submission is a suitable fit. Please do not send sensitive personal information. If you do not hear back, you may send one polite follow-up after a reasonable period.</p>

          <h2>Frequently Asked Questions About Writing for Us</h2>
          <div className="faq-list write-faqs">
            {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>

          <div className="write-cta">
            <span className="eyebrow">YOUR IDEA COULD HELP SOMEONE'S EVENING</span>
            <h2>Contribute to Dinner Productivity</h2>
            <p>Have an original recipe, a useful dinner guide or a practical meal planning idea? Send us a proposal and tell us what readers can learn from your contribution.</p>
            <Link className="button button-primary" href="/contact-us?subject=Write%20for%20Us%20Submission">Contact Our Editorial Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
