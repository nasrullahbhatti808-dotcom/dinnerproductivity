import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productivity Recipes",
  description: "Try practical productivity recipes for dinner planning, meal prep, and a smoother evening routine.",
};

const recipes = [
  { time: "10–15 minutes", title: "The Weekly Dinner Map", label: "Planning", intro: "Create a flexible outline for the week without assigning every meal in advance.", steps: ["Check your calendar for late or busy evenings.", "Choose two or three meals you feel comfortable making.", "Add one easy backup meal for an unpredictable day.", "Write down the ingredients you need and check your pantry first."], payoff: "A short plan can reduce repeated dinner decisions and help make grocery shopping more focused." },
  { time: "10 minutes", title: "The Kitchen Launch Pad", label: "Preparation", intro: "Set up one small thing that makes tomorrow's dinner easier.", steps: ["Choose the next meal you expect to prepare.", "Wash or portion one ingredient if it can be safely stored.", "Place the recipe or meal note where you can find it.", "Leave the workspace ready for the next step."], payoff: "You are not preparing the whole meal—just making the first step easier to begin." },
  { time: "5 minutes", title: "The After-Dinner Reset", label: "Evening routine", intro: "Create a simple stopping point so the kitchen feels ready for another day.", steps: ["Put leftovers away promptly and safely.", "Clear the main preparation surface.", "Load or organize dishes as your household allows.", "Write down anything you need to remember for tomorrow."], payoff: "A brief reset can make the next dinner routine feel less like starting from scratch." },
  { time: "15 minutes", title: "The Busy-Day Backup", label: "Time management", intro: "Make a dependable plan for evenings when your schedule changes.", steps: ["Keep a short list of quick meals your household likes.", "Choose options that use ingredients you often have available.", "Store the list where everyone can see it.", "Use the backup without treating it as a failure of the plan."], payoff: "A backup meal gives you a useful decision before the busy evening arrives." },
  { time: "20 minutes", title: "The Ingredient Pairing Plan", label: "Grocery strategy", intro: "Use overlapping ingredients across a few meals to simplify shopping.", steps: ["Choose two meals with one or more ingredients in common.", "Check quantities before adding items to your list.", "Plan how perishable ingredients will be used first.", "Keep substitutions flexible if an item is unavailable."], payoff: "Thoughtful overlap may reduce forgotten ingredients and make shopping more efficient." },
  { time: "5 minutes", title: "The Family Dinner Huddle", label: "Household teamwork", intro: "Make dinner planning a shared task instead of one person's mental checklist.", steps: ["Ask each person for one meal idea or preference.", "Agree on a realistic plan for the next few days.", "Assign one small task where appropriate.", "Keep the plan visible and easy to update."], payoff: "Shared expectations can make the dinner routine easier to coordinate." },
];

export default function RecipesPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="narrow page-heading">
          <span className="eyebrow">Small steps, repeatable systems</span>
          <h1>Productivity Recipes</h1>
          <p className="page-intro">Think of a productivity recipe as a short set of steps for a common dinner-time challenge. Choose one, try it in your own routine, and adjust it to fit your schedule.</p>
        <p>These ideas are meant to be practical—not strict rules. Use the time estimates as a guide, and remember that your routine can look different from someone else's.</p>
        <div className="recipe-tip"><strong>Start here:</strong> Choose just one recipe for this week. A small system you actually use is more helpful than a long list you never get to.</div>
      </div>
      <div className="recipe-grid">
        {recipes.map((recipe, i) => (
          <article className="recipe-card" key={recipe.title}>
            <div className="recipe-meta"><span>{recipe.label}</span><span>{recipe.time}</span></div>
            <h2>{recipe.title}</h2>
            <p>{recipe.intro}</p>
            <h3>Steps</h3>
            <ol>{recipe.steps.map(step => <li key={step}>{step}</li>)}</ol>
            <div className="recipe-payoff"><strong>Why it helps</strong><p>{recipe.payoff}</p></div>
          </article>
        ))}
      </div>
      </div>
      <div className="container recipe-bottom"><p>Need help or have a routine idea to share?</p><a className="text-link" href="/contact-us">Contact Dinner Productivity →</a></div>
    </section>
  );
}
