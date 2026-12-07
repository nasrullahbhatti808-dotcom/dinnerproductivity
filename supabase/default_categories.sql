-- Optional starter categories for the Dinner Productivity blog CMS.
-- Run once in Supabase SQL Editor. Existing categories are preserved.
insert into public.categories (name, slug, description, is_active)
values
  ('Meal Planning', 'meal-planning', 'Weekly meal plans, grocery planning and practical menu organization.', true),
  ('Easy Dinner Ideas', 'easy-dinner-ideas', 'Simple dinner inspiration and practical weeknight meal ideas.', true),
  ('Recipes', 'recipes', 'Original recipes, ingredient guides and clear cooking instructions.', true),
  ('Meal Prep', 'meal-prep', 'Preparing ingredients and meals ahead with realistic routines.', true),
  ('Cooking Tips', 'cooking-tips', 'Cooking techniques, beginner guidance and time-saving kitchen tips.', true),
  ('Kitchen Organization', 'kitchen-organization', 'Pantry organization, kitchen routines and efficient food preparation.', true),
  ('Healthy Meal Ideas', 'healthy-meal-ideas', 'Balanced everyday meal inspiration and responsible food guidance.', true),
  ('Family Meals', 'family-meals', 'Family dinner planning, shared meals and household meal routines.', true),
  ('Time-Saving Cooking', 'time-saving-cooking', 'Practical methods for making everyday cooking more manageable.', true)
on conflict (slug) do nothing;
