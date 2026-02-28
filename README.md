# Creole House Recipe Explorer

  URL: https://creole-house-recipe-xplorer.web.app/

Summary: A React app that shows a list of recipes and lets you click into a recipe details page using data from an external API.

## What worked well in this project (what was easy/straightforward)?
Getting the pages to show up with routing and displaying the recipe cards was straightforward once the layout was in place.

## What didn't work well (what was difficult to understand or parse)?
Testing was the hardest part at first because I didn’t understand the setup and why some tools expect certain defaults.

## What changes would you make to this project now that it's deployed?
I would improve the search and filtering so users can pick categories and quickly find recipes they want.

## What would you improve and/or add to this project now that it's deployed?
I would add favorites, better error messages, and a loading spinner, and I would improve the mobile layout more.

## How this project meets the criteria

- Application is functional and provides an experience to the user:
  - Users can browse a recipe catalog and open a details page for each recipe.
- Application uses Routes (React Router):
  - Uses routes for Home (/) and Recipe Details (/recipe/:id).
- Fetches external api:
  - Uses native fetch to load recipe data from TheMealDB API.
- Application deployed:
  - Deployed on Firebase Hosting using `npm run build` + `firebase deploy`.
- Submitted to GitHub properly:
  - Uses a feature branch, Pull Request, and merge into main.
- Utilizes reusable components:
  - Uses a reusable `RecipeCard` component to display each recipe.
- README updated:
  - Includes the live URL, summary, reflection questions, and criteria checklist.
- Incorporates Unit testing:
  - Includes a unit test for `RecipeCard`.
- Utilizes Modern JS (arrow functions, .map, etc):
  - Uses arrow functions, async/await, .map for rendering, and template strings.
- App has styling and is polished:
  - Uses CSS for layout, spacing, and readable formatting for recipe pages.

## Tests
npm test