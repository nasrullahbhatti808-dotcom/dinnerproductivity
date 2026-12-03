"use client";

import { useMemo, useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const tasks = [
  "Review the week's schedule",
  "Choose a few dinner ideas",
  "Check the pantry and refrigerator",
  "Write a focused grocery list",
  "Choose a flexible backup meal",
  "Prepare one suitable ingredient or kitchen task safely",
  "Review what worked this week",
];

export default function DinnerTools() {
  const [meals, setMeals] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<string[]>([]);
  const planned = useMemo(() => days.filter((day) => (meals[day] || "").trim()).length, [meals]);

  function updateMeal(day: string, value: string) {
    setMeals((current) => ({ ...current, [day]: value }));
  }

  function toggleTask(task: string) {
    setChecked((current) =>
      current.includes(task) ? current.filter((item) => item !== task) : [...current, task]
    );
  }

  return (
    <div className="dinner-tools">
      <section className="planner-card" aria-labelledby="planner-title">
        <div className="tool-heading">
          <div>
            <span className="eyebrow">Weekly meal outline</span>
            <h3 id="planner-title">Plan your dinners</h3>
            <p>Add a meal idea for any day. It is fine to leave days open for leftovers or plans that change.</p>
          </div>
          <span className="planner-count">{planned}/7 planned</span>
        </div>
        <div className="planner-grid">
          {days.map((day) => (
            <label className="planner-day" key={day}>
              <span>{day}</span>
              <input
                type="text"
                value={meals[day] || ""}
                onChange={(event) => updateMeal(day, event.target.value)}
                placeholder="Meal idea (optional)"
                aria-label={`${day} dinner idea`}
              />
            </label>
          ))}
        </div>
        <div className="planner-actions">
          <button className="button button-secondary" type="button" onClick={() => setMeals({})}>Clear planner</button>
          <button className="button button-primary" type="button" onClick={() => {
            const text = days.map((day) => `${day}: ${meals[day]?.trim() || "Not planned"}`).join("\n");
            void navigator.clipboard?.writeText(`My weekly dinner plan\n${text}`);
          }}>Copy weekly plan</button>
        </div>
        <p className="tool-note" aria-live="polite">You have added meal ideas for {planned} of 7 days. Your entries are temporary and are not sent to a server.</p>
      </section>

      <section className="planner-card checklist-card" aria-labelledby="checklist-title">
        <div className="tool-heading">
          <div>
            <span className="eyebrow">A simple preparation routine</span>
            <h3 id="checklist-title">Dinner planning checklist</h3>
            <p>Check off the steps that are useful for your week. You do not have to complete every item.</p>
          </div>
          <span className="planner-count">{checked.length}/{tasks.length} done</span>
        </div>
        <div className="checklist-progress" role="progressbar" aria-label="Checklist progress" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={checked.length}>
          <span style={{ width: `${(checked.length / tasks.length) * 100}%` }} />
        </div>
        <div className="checklist-items">
          {tasks.map((task) => (
            <label className={`checklist-item${checked.includes(task) ? " is-checked" : ""}`} key={task}>
              <input type="checkbox" checked={checked.includes(task)} onChange={() => toggleTask(task)} />
              <span>{task}</span>
            </label>
          ))}
        </div>
        <div className="planner-actions">
          <button className="button button-secondary" type="button" onClick={() => setChecked([])}>Reset checklist</button>
        </div>
      </section>
    </div>
  );
}
