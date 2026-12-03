import type { Metadata } from "next";
import Link from "next/link";
import DinnerTools from "@/components/dinner-tools";

export const metadata: Metadata = {
  title: "Dinner Productivity: Smart Meal Planning, Prep & Cooking Tips",
  description:
    "Improve dinner productivity with practical meal planning, meal prep, time-saving cooking tips, easy dinner ideas, and kitchen organization strategies.",
  alternates: { canonical: "https://dinnerproductivity.com/" },
  openGraph: {
    type: "website",
    url: "https://dinnerproductivity.com/",
    title: "Dinner Productivity: Smart Meal Planning, Prep & Cooking Tips",
    description:
      "Practical ways to plan dinners, prepare ingredients, organize your kitchen, and create a smoother evening routine.",
    siteName: "Dinner Productivity",
  },
};

const benefits = [
  { title: "Fewer last-minute decisions", text: "A simple dinner plan gives you a starting point before the busiest part of the day. You can still change it when plans shift." },
  { title: "More manageable evenings", text: "Preparing a few things ahead and keeping the kitchen organized can make the move from daily responsibilities to dinner feel smoother." },
  { title: "More focused shopping", text: "A weekly outline and a checked grocery list help you shop for meals you actually expect to make and notice ingredients you already have." },
  { title: "Less avoidable food waste", text: "Planning how and when to use perishable ingredients can make it easier to use what you buy. Store food safely and follow reliable food-safety guidance." },
  { title: "Shared household responsibility", text: "When appropriate, small tasks can be shared so that planning, preparation, and cleanup do not automatically fall to one person." },
];

const methods = [
  { n: "01", title: "Plan your dinners for the week", text: "Start by looking at the week ahead. Mark the evenings when you have less time, choose a few familiar meals, and leave room for leftovers or a flexible backup. You do not have to plan every detail. A short outline is enough to reduce the daily question of what to make.", tip: "Try this: choose two familiar meals, one new idea, one leftovers night, and one easy backup." },
  { n: "02", title: "Prepare ingredients before dinner time", text: "A little preparation can shorten the number of tasks waiting at dinner. Depending on the meal, you might wash produce, measure dry ingredients, or check that the items you need are available. Refrigerate perishable ingredients promptly and keep raw foods separate from ready-to-eat foods.", tip: "Try this: choose one safe, useful preparation task the day before—not the entire meal." },
  { n: "03", title: "Organize your kitchen for efficient cooking", text: "Keep everyday cookware, utensils, and frequently used ingredients easy to find. Group related items together and return them to consistent places after use. A clear preparation surface can make it easier to follow a recipe without repeatedly searching for tools.", tip: "Try this: spend five minutes putting the tools for your next meal in one easy-to-reach place." },
  { n: "04", title: "Use time-saving cooking methods", text: "Choose cooking methods that fit the meal and the time you have. One-pan meals, batch cooking, planned leftovers, and simple ingredient combinations can reduce repeated work. Follow recipe instructions and safe cooking temperatures; speed should never come at the expense of food safety.", tip: "Try this: make an extra suitable portion when it fits your plan, then cool and store leftovers safely." },
  { n: "05", title: "Create a realistic dinner schedule", text: "A useful dinner routine accounts for the time needed to prepare, cook, serve, and reset the kitchen. Work backward from when you hope to eat, but allow a little flexibility for delays. If the schedule is regularly too tight, simplify the meal rather than making the routine harder.", tip: "Try this: set a gentle reminder for the first preparation step, not just the time you want dinner served." },
  { n: "06", title: "Reduce food waste through better planning", text: "Before shopping, check the refrigerator, freezer, and pantry. Plan to use delicate or perishable ingredients when they are at their best, and keep a visible note of items that should be used soon. Freeze suitable foods when appropriate and label stored items so they are easier to identify.", tip: "Try this: add one 'use what we have' meal to your weekly plan." },
  { n: "07", title: "Share dinner responsibilities", text: "Where it works for your household, make dinner a shared routine. One person might check the plan while another sets the table or handles an age-appropriate task. Clear, small responsibilities can make the evening easier to coordinate and help everyone understand the routine.", tip: "Try this: agree on one small task each person can comfortably take responsibility for." },
];

const faqs = [
  { q: "What does dinner productivity mean?", a: "Dinner productivity means organizing the planning, shopping, preparation, cooking, and cleanup around dinner so the routine feels more manageable. It is about reducing avoidable stress and making better use of the time and resources you have." },
  { q: "How can I make dinner planning easier?", a: "Begin with your calendar, choose a few meals that fit the week, check what ingredients you already have, and write a focused grocery list. Keep one flexible backup option for days when plans change." },
  { q: "How far ahead should I plan dinners?", a: "A weekly outline works well for many households, but there is no single required schedule. You can plan three or four days at a time if that better matches your shopping habits, work schedule, or food preferences." },
  { q: "What can I prepare ahead for dinner?", a: "Depending on the recipe, you may be able to wash produce, portion ingredients, prepare a sauce, or organize the tools you will need. Follow safe storage guidance, refrigerate perishable food promptly, and avoid leaving food at room temperature for extended periods." },
  { q: "How do I save time cooking on busy weeknights?", a: "Use familiar meals, keep a short list of quick options, organize frequently used tools, and consider planned leftovers or batch preparation. Choose a realistic meal for the time available rather than trying to fit a complicated recipe into a busy evening." },
  { q: "How can families share dinner tasks?", a: "Talk through the routine and choose small tasks that suit each person's ability and schedule. Tasks might include checking the meal plan, setting the table, washing suitable produce with supervision, or helping with cleanup." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">A practical guide to easier evenings</span>
            <h1>Dinner Productivity: Make Dinner Planning and Cooking <em>Easier</em></h1>
            <p className="hero-lead">Improve dinner productivity with a simple approach to meal planning, meal preparation, efficient cooking, and kitchen organization. A few realistic habits can make weeknight dinners feel more manageable—without turning your evening into another complicated project.</p>
            <div className="button-row">
              <Link className="button button-primary" href="/productivity-recipes">Explore Productivity Recipes</Link>
              <a className="button button-secondary" href="#weekly-planner">Start Planning</a>
            </div>
            <div className="hero-note"><span className="note-dot" /> Flexible ideas for real-life schedules and households</div>
          </div>
          <div className="hero-card" aria-label="Example of a simple dinner routine">
            <div className="hero-card-top"><span>YOUR EVENING RESET</span><span className="status-pill">Simple plan</span></div>
            <div className="plate-art"><div className="plate-ring"><div className="plate-center"><span>DINNER</span><strong>+</strong><span>TIME</span></div></div></div>
            <div className="routine-list">
              <div><span className="check">✓</span><span>Choose a meal</span><b>Plan</b></div>
              <div><span className="check">✓</span><span>Prepare one thing</span><b>Prep</b></div>
              <div><span className="check">○</span><span>Reset the kitchen</span><b>Repeat</b></div>
            </div>
            <p className="card-foot">Small steps can make a big difference.</p>
          </div>
        </div>
      </section>

      <section className="section" id="what-is-dinner-productivity">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Start with the basics</span>
            <h2>What Is Dinner Productivity?</h2>
            <p>Dinner productivity is the practice of making the whole dinner process work more smoothly. It includes deciding what to eat, planning groceries, preparing ingredients, cooking, serving, and resetting the kitchen. The goal is not to rush every meal. It is to make routine tasks easier to manage so there is more room for the parts of the evening that matter.</p>
          </div>
          <div className="three-grid">
            <article className="info-card"><span className="card-number">01</span><h3>Plan ahead</h3><p>Use a flexible weekly dinner plan and a practical grocery list to reduce repeated decisions.</p></article>
            <article className="info-card"><span className="card-number">02</span><h3>Prepare thoughtfully</h3><p>Organize ingredients, tools, and timing before cooking begins, while following safe food handling practices.</p></article>
            <article className="info-card"><span className="card-number">03</span><h3>Keep it realistic</h3><p>Build a routine around your actual schedule, energy, household needs, and budget.</p></article>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="why-it-matters">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The value of a simple system</span>
            <h2>Why Is Dinner Productivity Important?</h2>
            <p>Dinner is one part of a busy day, but it can involve many small decisions. A repeatable approach helps bring those decisions together.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map((item, i) => <article className="info-card" key={item.title}><span className="card-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section" id="practical-ways">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Seven practical habits</span>
            <h2>7 Practical Ways to Improve Dinner Productivity</h2>
            <p>You do not need to change everything at once. Choose one idea, try it for a few evenings, and adjust it to fit your routine.</p>
          </div>
          <div className="method-list">
            {methods.map((item) => <article className="method-card" key={item.n}>
              <span className="method-number">{item.n}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p><div className="method-tip"><strong>Small step:</strong> {item.tip.replace("Try this: ", "")}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="weekly-system">
        <div className="container split">
          <div>
            <span className="eyebrow">A repeatable weekly system</span>
            <h2>A Simple Weekly Dinner Productivity System</h2>
            <p>A weekly dinner routine does not need to be strict. Use these steps as a starting framework and change the order or timing whenever your week requires it.</p>
            <ol className="numbered-list">
              <li><strong>Review the week:</strong> Notice busy evenings, appointments, and days when you have more time.</li>
              <li><strong>Choose meals:</strong> Pick a mix of familiar meals, flexible options, and planned leftovers.</li>
              <li><strong>Check supplies:</strong> Look through your pantry, refrigerator, and freezer before making a grocery list.</li>
              <li><strong>Prepare one small thing:</strong> Organize a tool or complete a suitable preparation task safely.</li>
              <li><strong>Review and reset:</strong> Notice what worked and make one adjustment for next week.</li>
            </ol>
            <Link className="text-link" href="/productivity-recipes">Explore practical productivity recipes →</Link>
          </div>
          <div className="steps-card">
            <div className="step"><span>1</span><div><h3>Check your week</h3><p>Mark busy, relaxed, and unpredictable evenings.</p></div></div>
            <div className="step"><span>2</span><div><h3>Pick flexible meals</h3><p>Choose meals that suit your time and ingredients.</p></div></div>
            <div className="step"><span>3</span><div><h3>Make a focused list</h3><p>Check what you already have before shopping.</p></div></div>
            <div className="step"><span>4</span><div><h3>Prepare and reset</h3><p>Complete one useful task and leave a clear next step.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section" id="busy-families">
        <div className="container split">
          <div>
            <span className="eyebrow">For changing schedules</span>
            <h2>Dinner Productivity for Busy Families</h2>
            <p>Family schedules can change from day to day. A helpful dinner routine leaves room for school, work, activities, and different appetites. Keep a short list of familiar meals, make the weekly plan visible, and agree on simple responsibilities where appropriate.</p>
            <p>It can also help to identify the evenings when a low-effort meal is the most realistic choice. A flexible backup is part of a good plan—not a sign that the plan has failed.</p>
            <Link className="text-link" href="/about-us">Learn more about our practical approach →</Link>
          </div>
          <div className="family-note">
            <span className="eyebrow">A flexible family routine</span>
            <h3>Make the next step clear.</h3>
            <ul><li>Keep the dinner plan somewhere visible.</li><li>Choose one backup meal for busy evenings.</li><li>Share small tasks that suit each person.</li><li>Review the plan together when schedules change.</li></ul>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="common-mistakes">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Keep expectations practical</span>
            <h2>Common Dinner Planning Mistakes to Avoid</h2>
            <p>A dinner system should reduce friction. If it becomes difficult to maintain, simplify it.</p>
          </div>
          <div className="three-grid">
            <article className="info-card"><h3>Planning too many complicated meals</h3><p>Choose a realistic mix of familiar meals and easier options instead of filling every night with a new recipe.</p></article>
            <article className="info-card"><h3>Forgetting to check what you own</h3><p>Review your pantry and refrigerator before shopping so your list reflects what is actually needed.</p></article>
            <article className="info-card"><h3>Leaving no room for change</h3><p>Keep a backup meal and allow the plan to move when an evening becomes unexpectedly busy.</p></article>
          </div>
        </div>
      </section>

      <section className="section" id="tools">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Useful everyday helpers</span>
            <h2>Useful Tools for Better Dinner Productivity</h2>
            <p>Simple tools can support a routine without making it complicated. Start with what you already have.</p>
          </div>
          <div className="three-grid">
            <article className="info-card"><h3>Weekly dinner planner</h3><p>Keep meal ideas and busy evenings in one place.</p></article>
            <article className="info-card"><h3>Grocery list</h3><p>Group ingredients by section and check supplies before shopping.</p></article>
            <article className="info-card"><h3>Kitchen timer</h3><p>Use reminders to keep track of cooking and preparation steps.</p></article>
            <article className="info-card"><h3>Food storage containers</h3><p>Store suitable leftovers safely and label them clearly.</p></article>
            <article className="info-card"><h3>Recipe collection</h3><p>Keep dependable meal ideas easy to find when planning.</p></article>
            <article className="info-card"><h3>Preparation checklist</h3><p>Break the routine into small steps you can check off.</p></article>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="weekly-planner">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Make a plan you can use</span>
            <h2>Your Simple Weekly Dinner Planner</h2>
            <p>Write a meal idea for each day. Your entries stay in this planner while the page is open; copy or note your plan somewhere permanent if you want to keep it.</p>
          </div>
          <DinnerTools />
        </div>
      </section>

      <section className="section" id="faqs">
        <div className="container narrow">
          <div className="section-heading">
            <span className="eyebrow">Common questions</span>
            <h2>Dinner Productivity FAQs</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => <details className="faq-item" key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container feature-band">
          <div><span className="eyebrow">Start with one small change</span><h2>Make your next dinner easier to plan.</h2><p>Explore practical routines, choose one idea to try, and build a dinner system that supports your real life.</p></div>
          <Link className="button button-primary" href="/productivity-recipes">Explore Productivity Recipes</Link>
        </div>
      </section>
    </>
  );
}
