# NutriTrack

NutriTrack is a web application for tracking daily nutrition and physical activity.
Users can record meals and workouts, monitor their progress, and create custom recipes.

## Data model

The main list contains daily nutrition and physical activity entries.

| Field | Type | Notes |
|---|---|---|
| name | text | Required, max 100 characters |
| completed | boolean | Shows whether a meal was consumed or an activity was completed; default false |
| type | fixed values | Meal, Activity |
| category | relation | Examples: Breakfast, Lunch, Dinner, Snack, Cardio, Strength |
| user | relation | The owner of the entry |
| calories | number | Calories consumed or burned |
| date | date | Date of the entry |

Additional fields may be added later depending on the entry type, such as protein, carbohydrates, fat, duration or distance.

## Sample data

The following sample entries will be used throughout the project:

1. **Greek Yogurt Breakfast**
    - Status: completed
    - Type: Meal
    - Category: Breakfast
    - Calories: 420 kcal

2. **Morning Run**
    - Status: active
    - Type: Activity
    - Category: Cardio
    - Calories burned: 320 kcal

3. **Vegetable Pasta Lunch**
    - Status: active
    - Type: Meal
    - Category: Lunch
    - Calories: 650 kcal

## Custom Recipes

NutriTrack will also include a separate custom recipes module.
Users will be able to create recipes with ingredients, quantities and nutritional information and later use saved recipes when adding meals to their daily nutrition log.


## How to run

### Stage 1 and 2 - Static Mockup

Open `mockup/index.html` directly in a modern web browser.

No build step or server is required for the static mockup.

### Stage 3 - React Application

The current NutriTrack application is built with React and Vite.

Requirements:
- Node.js
- npm

From the project root, run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

http://localhost:5173/

To create a production build, run:

```bash
npm run build
```

The generated files are stored in `frontend/dist/`.


## AI usage

| Tool | Used for |
|---|---|
| ChatGPT | Project theme definition, data model design, application planning and guidance for the project setup |

Details per stage will be documented in the `ai-log/` folder.

| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [Description](https://github.com/Mushy17/NutriTrack/blob/9bfdae98ca8a085e4fd442a2aaf4fb36b1041fa2/README.md#L1-L4), [Data model](https://github.com/Mushy17/NutriTrack/blob/9bfdae98ca8a085e4fd442a2aaf4fb36b1041fa2/README.md#L5-L17), [Sample data](https://github.com/Mushy17/NutriTrack/blob/9bfdae98ca8a085e4fd442a2aaf4fb36b1041fa2/README.md#L18-L38), [How to run](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/README.md#L44-L48) | Read the project description, data model, sample entries and instructions for opening the static mockup. |
| S1-R2 | AI usage section | [README.md – AI usage](https://github.com/Mushy17/NutriTrack/blob/9bfdae98ca8a085e4fd442a2aaf4fb36b1041fa2/README.md#L49-L55) | Verify that AI support is documented in the README. |
| S1-R3 | AI log for Stage 1 | [ai-log/etapa-01.md](https://github.com/Mushy17/NutriTrack/blob/7612b52/ai-log/etapa-01.md#L1-L33) | Read the Stage 1 AI log and the documented prompts and decisions. |
| S1-R4 | Header, form with text field and fixed list, three project-specific cards | [Header](https://github.com/Mushy17/NutriTrack/blob/7612b52/index.html#L15-L25), [Form](https://github.com/Mushy17/NutriTrack/blob/7612b52/index.html#L31-L55), [Three entries](https://github.com/Mushy17/NutriTrack/blob/7612b52/index.html#L61-L125) | Open the original Stage 1 index.html and inspect the structure and sample entries. |
| S1-R5 | Completed card has a distinct appearance | [Completed card markup](https://github.com/Mushy17/NutriTrack/blob/7612b52/index.html#L65-L83), [CSS .done rules](https://github.com/Mushy17/NutriTrack/blob/7612b52/style.css#L195-L202) | Verify the first entry has the done class, a struck-through title and completed styling. |
| S1-R6 | Two-column desktop layout and one column below 700 px | [Desktop grid](https://github.com/Mushy17/NutriTrack/blob/7612b52/style.css#L54-L63), [Mobile breakpoint](https://github.com/Mushy17/NutriTrack/blob/7612b52/style.css#L226-L233) | Resize the browser viewport below 700 px. |
| S1-R7 | Visible keyboard focus and readable system dark theme | [Focus visible](https://github.com/Mushy17/NutriTrack/blob/7612b52/style.css#L220-L223), [Dark-mode variables](https://github.com/Mushy17/NutriTrack/blob/7612b52/style.css#L236-L254) | Navigate using Tab and test operating-system dark mode. |
| S1-R8 | Stage 1 implementation commit was pushed to GitHub | [Stage 1 implementation commit](https://github.com/Mushy17/NutriTrack/commit/7612b52) | Open the GitHub commit and verify its implementation files. |

## Stage 2: data logic

Plain JavaScript, no DOM. `entries.js` contains the NutriTrack data array and the functions used to read and modify the data.

The implemented operations include:
- listing entry names;
- counting active entries;
- searching entries by name;
- adding entries with validation;
- toggling the completed state;
- deleting entries.

All operations are implemented without modifying the original array. Results and validation messages are printed in the browser console (F12).


| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S2-R1 | JavaScript file is linked and console tests run on page load | [Script inclusion](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/index.html#L299), [Console tests](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L110-L157) | Open the static index.html and inspect the browser console after loading. |
| S2-R2 | Array with at least three entries and the mandatory fields | [Three sample entries](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L1-L33) | Verify unique IDs and the name, completed, and type fields. |
| S2-R3 | List, count, search, add, toggle and delete functions | [listNames](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L34-L36), [countActive](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L38-L40), [searchByName](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L42-L48), [addEntry](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L60-L96), [toggleCompleted](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L98-L104), [deleteEntry](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L106-L108) | Inspect the six function definitions and verify their console-test results. |
| S2-R4 | Adding an entry rejects empty names and invalid types | [Name validation](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L71-L74), [Type validation](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L75-L78), [Console tests](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L155-L157) | Confirm the console displays validation messages for an empty name and InvalidType. |
| S2-R5 | Adding an entry does not modify the original array | [Immutable add using spread](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L85-L96), [Original vs new list test](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/entries.js#L124-L135) | Compare the four-entry result with the unchanged original three-entry array. |
| S2-R6 | README and Stage 2 AI log are completed | [README – Stage 2](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/README.md#L56-L68), [AI log – Stage 2](https://github.com/Mushy17/NutriTrack/blob/8cf9d2b653d4699f2c23176c07c7fa1920254aff/ai-log/etapa-02.md#L1-L36) | Review the Stage 2 explanation and AI usage log. |
| S2-R7 | Stage 2 implementation commit was pushed to GitHub | [Stage 2 implementation commit](https://github.com/Mushy17/NutriTrack/commit/3c463b0) | Verify the implementation commit in the GitHub history. |

## Stage 3: Vite and React Project

NutriTrack has been migrated from a static HTML/CSS application to a React application initialized with Vite.

The React application is located in the `frontend/` directory, while the original files from Stages 1 and 2 are preserved in `mockup/`.

### Implemented features

- Initialized the React project using Vite and ESLint.
- Installed the required dependencies using npm.
- Removed the default Vite demonstration files.
- Reused the custom NutriTrack CSS design from Stage 1.
- Migrated the entries array from Stage 2 into `App.jsx`.
- Implemented dynamically calculated dashboard statistics:
   - Total entries
   - Active entries
   - Calories consumed
   - Calories burned
- Displayed the entries as formatted JSON using `JSON.stringify()`.
- Successfully tested the development server with `npm run dev`.
- Successfully verified the production build with `npm run build`.

### Project Structure

- `mockup/` - Original HTML, CSS and JavaScript files.
- `frontend/` - React application created with Vite.
- `frontend/src/App.jsx` - Main React component and entry data.
- `frontend/src/App.css` - Reused NutriTrack styles.
- `frontend/src/main.jsx` - React application entry point.
- `ai-log/` - AI assistance documentation.

### Next Steps

Stage 4 will replace the JSON representation with reusable React components and introduce user interactions.


| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S3-R1 | Vite development server starts with npm run dev | [package.json – Vite scripts](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/package.json#L6-L10) | From frontend/, run npm install and npm run dev. |
| S3-R2 | NutriTrack name and dashboard counters are calculated from data | [Derived calculations](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.jsx#L33-L47), [App title](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.jsx#L49-L57), [Rendered counters](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.jsx#L73-L92) | Modify sample data temporarily and check the dashboard calculations. |
| S3-R3 | React app uses sample entries from README | [App.jsx – Initial entries](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.jsx#L1-L32) | Compare the array with the three README entries. |
| S3-R4 | Stage 1 visual design is reused in the React application | [App.css – Color variables](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.css#L5-L32), [Header styles](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.css#L60-L74), [Dashboard cards](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/src/App.css#L227-L249) | Compare the React styles and NutriTrack visual identity with the static mockup. |
| S3-R5 | node_modules and build output are ignored; production build is available | [.gitignore – Exclusions](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/.gitignore#L10-L12), [Build script](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/frontend/package.json#L7-L9) | Verify node_modules and dist are ignored and run npm run build. |
| S3-R6 | README Stage 3 section and AI usage log are complete | [README – Stage 3](https://github.com/Mushy17/NutriTrack/blob/ad41e3565c4ef87e1ea583bd5667254d5dd70f36/README.md#L127-L157), [Completed AI log – Stage 3](https://github.com/Mushy17/NutriTrack/blob/64645634a3036b1c2c8e386b78d591f5551f26a9/ai-log/etapa-03.md#L1-L49) | Read the Stage 3 documentation and complete AI log; the file was empty at the implementation commit and filled later. |
| S3-R7 | Stage 3 implementation commit is published | [Stage 3 implementation commit](https://github.com/Mushy17/NutriTrack/commit/ad41e3565c4ef87e1ea583bd5667254d5dd70f36) | Open the implementation commit on GitHub. |

## Stage 4: Components Rendered from Data

In Stage 4, the JSON representation from Stage 3 was replaced with reusable React components that dynamically render NutriTrack entries.

### Implemented Features

- Created `EntryCard.jsx` to display a single nutrition or activity entry.
- Created `EntryList.jsx` to render the entire entries array.
- Used React props to pass data between components.
- Used `map()` to generate entry cards dynamically.
- Used `key={entry.id}` to uniquely identify each rendered card.
- Implemented conditional rendering for an empty list.
- Displayed different visual styles for active and completed entries.
- Preserved the custom NutriTrack design from Stage 1.

### React Components

- `EntryCard` receives a single entry through props and displays its name, type, category, calories and completion status.
- `EntryList` receives the entire entries array and renders one `EntryCard` component for each entry.

### Testing

The following tests were completed successfully:

- Verified that all three sample entries render correctly.
- Verified that an empty array displays the appropriate message.
- Verified that dashboard statistics update when the array is empty.
- Verified that changing an entry's completion status updates its appearance.
- Verified that the browser console contains no React warnings or errors.
- Successfully executed `npm run build` and `npm run lint`.

### Next Steps

Stage 5 will introduce React local state and event handling to make the entries interactive.


| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S4-R1 | At least two reusable React components in src/Components/ | [EntryCard component](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryCard.jsx#L16-L20), [EntryList component](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryList.jsx#L3-L3) | Verify both files export React components. |
| S4-R2 | EntryCard receives and displays entry data through props | [EntryCard – Props and content](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryCard.jsx#L16-L47) | Verify that name, type, category, calories, and completion status come from entry. |
| S4-R3 | EntryList renders entries using map() and key={entry.id} | [EntryList – map and key](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryList.jsx#L12-L21) | Verify the map() call, stable key and browser console. |
| S4-R4 | Empty list shows an explicit message | [EntryList – Empty state](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryList.jsx#L3-L10) | Temporarily pass an empty array and check for No entries available. |
| S4-R5 | Completed status changes card styling | [EntryCard – Conditional class](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryCard.jsx#L22-L23), [EntryCard – Status text](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/Components/EntryCard.jsx#L42-L47), [App.css – Completed styling](https://github.com/Mushy17/NutriTrack/blob/b4b19523dd40d69eb28a7197755c2cfd28fbf98f/frontend/src/App.css#L670-L680) | Change completed in the array and check the title and status appearance. |
| S4-R6 | Stage 4 README section and AI usage log are completed | [README – Stage 4](https://github.com/Mushy17/NutriTrack/blob/64645634a3036b1c2c8e386b78d591f5551f26a9/README.md#L169-L197), [AI log – Stage 4](https://github.com/Mushy17/NutriTrack/blob/64645634a3036b1c2c8e386b78d591f5551f26a9/ai-log/etapa-04.md#L1-L42) | Read the documented implementation and AI usage log. |
| S4-R7 | Stage 4 implementation commit is published | [Stage 4 implementation commit](https://github.com/Mushy17/NutriTrack/commit/b4b19523dd40d69eb28a7197755c2cfd28fbf98f) | Verify the GitHub implementation commit. |

## Stage 5 – Local State and Events

Stage 5 introduces interactive functionality using React state and event handlers.

### Implemented Features

- **Local state management:** Entries are stored in the `App` component using React's `useState` hook.
- **Toggle entry status:** Users can mark entries as completed or active using controlled checkboxes.
- **Delete entries:** Users can remove individual entries using the Delete button.
- **Dynamic dashboard:** Total entries, active entries, calories consumed, and calories burned are recalculated automatically.
- **Empty state:** A dedicated message appears when all entries have been deleted.
- **Theme switching:** Users can switch between light and dark modes using a button in the application header.
- **System theme detection:** The initial theme follows the operating system's color scheme preference.

### React State and Events

The application uses immutable state updates:

- `map()` updates the completion status of an entry.
- `filter()` removes an entry from the list.
- Event handlers are passed from `App` to `EntryList` and `EntryCard` through props.

Dashboard statistics are derived from the entries array rather than stored in separate state variables.

### Theme Management

The selected theme is managed through React state and applied using the `data-theme` attribute on the HTML element.

CSS variables are used to define the appearance of the light and dark themes.

Theme preferences and entries are stored only in local React state. Changes are reset when the page is refreshed.

### Validation

The following functionality was tested successfully:

- Toggling an entry between active and completed.
- Updating the active entries counter.
- Deleting entries and updating dashboard statistics.
- Displaying the empty state when no entries remain.
- Switching between light and dark themes.
- Updating the `data-theme` HTML attribute.
- Checking the browser console for errors.
- Running `npm run lint` successfully.
- Running `npm run build` successfully.


## Stage 5 Checklist

| ID | Requirement | Evidence (Exact Code Lines) | Verification |
|---|---|---|---|
| S5-R1 | The entries list is managed using React `useState` in `App`. | [App.jsx – State initialization (L44–L45)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L44-L45) | Verify that `entries` is initialized from `INITIAL_ENTRIES` using `useState`. |
| S5-R2 | Entries can be toggled between active and completed, with an updated visual status. | [App.jsx – handleToggle (L47–L55)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L47-L55), [EntryCard.jsx – Controlled checkbox (L28–L34)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/Components/EntryCard.jsx#L28-L34) | Toggle a checkbox and verify the completion status, card appearance, and active entries counter. |
| S5-R3 | Entries can be deleted using a button. | [App.jsx – handleDelete (L57–L61)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L57-L61), [EntryCard.jsx – Delete button (L70–L77)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/Components/EntryCard.jsx#L70-L77), [EntryList.jsx – Empty state (L4–L10)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/Components/EntryList.jsx#L4-L10) | Delete an entry and verify that it disappears. Delete all entries to verify the empty state. |
| S5-R4 | Dashboard counters are derived directly from the entries state. | [App.jsx – Derived statistics (L70–L81)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L70-L81) | Verify that total entries, active entries, calories consumed, and calories burned update automatically without separate counter states. |
| S5-R5 | State updates are immutable. | [App.jsx – Immutable map update (L47–L55)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L47-L55), [App.jsx – Immutable filter update (L57–L61)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L57-L61) | Confirm that `map()` and object spreading are used for toggling, and `filter()` is used for deletion. |
| S5-R6 | Light/dark theme switching uses React state and the HTML `data-theme` attribute. | [App.jsx – Theme initialization (L37–L45)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L37-L45), [App.jsx – Theme handler (L63–L68)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L63-L68), [App.jsx – Toggle button (L97–L104)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.jsx#L97-L104), [App.css – Dark theme variables (L975)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/frontend/src/App.css#L975) | Switch themes and verify the interface colors, button label, and `data-theme` attribute in browser Developer Tools. |
| S5-R7 | The application has no console errors, and README and AI usage log are completed. | [README.md – Stage 5 Documentation (L241)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/README.md#L241), [ai-log/etapa-05.md – AI Usage Log (L1)](https://github.com/Mushy17/NutriTrack/blob/e8970676f37e6272e77d2839c78fb0d81a334683/ai-log/etapa-05.md#L1) | Confirm that no browser console errors occur and that `npm run lint` and `npm run build` complete successfully. |
| S5-R8 | The Stage 5 implementation commit is published on GitHub. | [Stage 5 – Implementation commit](https://github.com/Mushy17/NutriTrack/commit/e8970676f37e6272e77d2839c78fb0d81a334683) | Verify that the commit is available in the GitHub repository history. |


## Stage 6 – Data from a Mock API

Stage 6 introduces asynchronous data loading using a REST API powered by `json-server`.

The application's entries are no longer hardcoded in React. Instead, they are stored in `frontend/db.json` and retrieved through HTTP requests.

### Implemented Features

- **Mock REST API:** Uses `json-server@0.17.4` to expose NutriTrack entries.
- **External data source:** Five sample entries are stored in `db.json`.
- **HTTP requests:** Uses `fetch()`, `async/await`, and response validation through `res.ok`.
- **API service layer:** All HTTP requests are centralized in `src/api.js`.
- **Environment configuration:** The API URL can be configured using `VITE_API_URL`.
- **React lifecycle:** Uses `useEffect()` to fetch data when the application mounts.
- **Loading state:** Displays `Loading entries...` while waiting for the server.
- **Error handling:** Displays an explanatory message when the API is unavailable.
- **Existing functionality:** Preserves entry toggling, deletion, dashboard statistics, and light/dark themes.

### Running the Application

The application requires two terminals.

**Terminal 1 – Start the API**

```bash
cd frontend
npm run api
```

API endpoint: `http://localhost:3001/entries`

**Terminal 2 – Start React**

```bash
cd frontend
npm run dev
```

Frontend: `http://localhost:5173`

Both servers must be running for the application to load entries successfully.

### Project Structure

```text
frontend/
├── db.json
├── .env.example
├── package.json
└── src/
    ├── api.js
    ├── App.jsx
    ├── App.css
    └── Components/
        ├── EntryList.jsx
        └── EntryCard.jsx
```

### API Configuration

The API base URL is read from the `VITE_API_URL` environment variable.

The `.env.example` file documents the default API address:

```dotenv
VITE_API_URL=http://localhost:3001
```

### Loading States

The application handles three possible states:

1. **Loading:** The request is in progress.
2. **Success:** Entries are displayed after a successful response.
3. **Error:** A message explains that the server could not be reached.

### Validation

The following tests were completed successfully:

- Retrieved five entries from the `/entries` endpoint.
- Verified the API requests in Browser Developer Tools.
- Confirmed that responses with HTTP status `304 Not Modified` are handled successfully through browser caching.
- Verified the error message after stopping the API server.
- Verified the loading message using a simulated four-second delay.
- Confirmed that entry toggling, deletion, statistics, and theme switching still work.

**Note:** Entry toggling and deletion remain local to React state. Changes are not persisted to `db.json` and are reset when the page is refreshed. Server-side persistence will be introduced in Stage 7.

## Stage 6 Checklist

| ID | Requirement | Evidence (Exact Code Lines) | How to Check |
|---|---|---|---|
| S6-R1 | The mock API starts using `npm run api` and exposes JSON data. | [package.json – API script (L6–L11)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/package.json#L6-L11), [db.json – Sample entries (L1–L54)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/db.json#L1-L54) | Run `npm run api` and open `http://localhost:3001/entries`. Verify that five entries are returned. |
| S6-R2 | Entry data is no longer hardcoded in React. | [App.jsx – Empty initial state (L12–L16)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/App.jsx#L12-L16), [App.jsx – API data loading (L17–L43)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/App.jsx#L17-L43) | Confirm that `entries` starts as an empty array and is populated using data retrieved from the API. |
| S6-R3 | A loading message is displayed while waiting for API data. | [App.jsx – Loading state (L14)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/App.jsx#L14), [App.jsx – Loading message (L146–L150)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/App.jsx#L146-L150) | Start the API with `--delay 4000` and refresh the page. Verify that `Loading entries...` appears before the list. |
| S6-R4 | An explanatory error message is displayed when the API is unavailable. | [App.jsx – Error handling (L27–L34)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/App.jsx#L27-L34), [App.jsx – Error message (L151–L157)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/App.jsx#L151-L157) | Stop `npm run api` and refresh the application. Verify that an error message appears instead of a blank page. |
| S6-R5 | HTTP requests are centralized in `api.js`, and the API URL is configurable through an environment variable. | [api.js – API configuration (L1–L2)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/api.js#L1-L2), [api.js – fetch and response validation (L4–L12)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/src/api.js#L4-L12), [.env.example – API URL (L1–L2)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/frontend/.env.example#L1-L2) | Verify that `fetch()` and `res.ok` are implemented in `api.js` and that `VITE_API_URL` is documented. |
| S6-R6 | The README contains Stage 6 documentation, and the AI usage log is completed. | [README.md – Stage 6 (L267–L347)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/README.md#L267-L347), [ai-log/etapa-06.md – AI Usage Log (L1–L63)](https://github.com/Mushy17/NutriTrack/blob/531d2abb9489dbcaa3792686dae3d321bdd03b9c/ai-log/etapa-06.md#L1-L63) | Read the implementation documentation, setup instructions, testing results, and AI usage log. |
| S6-R7 | The Stage 6 implementation is committed and published on GitHub. | [Stage 6 – Implementation commit](https://github.com/Mushy17/NutriTrack/commit/531d2abb9489dbcaa3792686dae3d321bdd03b9c) | Verify that the implementation commit is available in the repository history. |

**Stage 6 implementation commit:** `531d2abb9489dbcaa3792686dae3d321bdd03b9c`

**Validation status:** All Stage 6 requirements have been implemented and tested successfully.

## Stage 7: Form and Validation

NutriTrack now supports full CRUD operations through a mock REST API powered by JSON Server.

Users can create new meal and activity entries directly from a controlled React form. The form validates required fields, limits entry names to 100 characters, and accepts only positive whole numbers for calories.

All changes are persisted through the API:
- **GET** retrieves existing entries.
- **POST** creates and saves new entries.
- **PATCH** updates the completion status of an entry.
- **DELETE** permanently removes an entry.

The application updates its React state only after the server confirms a successful operation. While a new entry is being saved, the submit button is disabled to prevent duplicate submissions. If saving fails, the entered values remain available and an error message is displayed.

A `tw.json` configuration file and standardized `data-testid` attributes support automated evaluation.

The existing NutriTrack dashboard, weekly analytics, and light/dark theme remain available.


## Stage 7 Checklist

| ID | Requirement | Evidence (Exact Code Lines) | How to Check |
|---|---|---|---|
| S7-R1 | The entry form is controlled: every field uses value and onChange. | [EntryForm.jsx – Form state (L8–L13)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L8-L13), [Controlled inputs (L96–L151)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L96-L151) | Inspect the form component and verify that text, select, and number inputs use React state with value and onChange. |
| S7-R2 | Submitting an empty entry name displays a validation error without sending an API request. | [EntryForm.jsx – Validation (L22–L42)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L22-L42), [Submit validation (L44–L56)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L44-L56), [Error message (L153–L161)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L153-L161) | Submit the form with an empty name. Verify that an error appears and no POST request is sent in Network. |
| S7-R3 | New entries are saved through POST, displayed in the list, and persist after page refresh. | [api.js – POST request (L28–L34)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/api.js#L28-L34), [App.jsx – handleAddEntry (L110–L115)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/App.jsx#L110-L115) | Add a valid meal or activity, refresh the application, and verify that the new entry remains in the list and in db.json. |
| S7-R4 | Entry completion updates and deletion are persisted using PATCH and DELETE. | [App.jsx – handleToggle (L74–L94)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/App.jsx#L74-L94), [App.jsx – handleDelete (L95–L107)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/App.jsx#L95-L107), [api.js – PATCH and DELETE (L35–L48)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/api.js#L35-L48) | Toggle an entry and refresh to verify persistence. Delete a test entry and refresh to confirm it does not reappear. |
| S7-R5 | The submit button is disabled while saving, and form values are cleared only after successful submission. | [EntryForm.jsx – Saving state and submit handling (L44–L82)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L44-L82), [Disabled submit button (L162–L169)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L162-L169) | Start json-server with --delay 3000 and verify that the button shows Saving... and becomes disabled. Stop the API and submit to confirm that entered values remain available. |
| S7-R6 | The repository contains tw.json and all required data-testid attributes for automated evaluation. | [tw.json – Evaluation configuration (L1–L10)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/tw.json#L1-L10), [EntryForm.jsx – Form attributes (L91–L169)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryForm.jsx#L91-L169), [EntryCard.jsx – Card attributes (L21–L77)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryCard.jsx#L21-L77), [EntryList.jsx – Empty state (L3–L9)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/Components/EntryList.jsx#L3-L9), [App.jsx – Loading and error attributes (L378–L393)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/frontend/src/App.jsx#L378-L393) | Open the browser console and inspect document.querySelectorAll('[data-testid]'). Verify the required attributes and the resource, title, done, and sample fields in tw.json. |
| S7-R7 | README includes Stage 7 documentation and the AI usage log is completed. | [README.md – Stage 7 documentation (L356–L370)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/README.md#L356-L370), [ai-log/etapa-07.md – AI Usage Log (L1–L77)](https://github.com/Mushy17/NutriTrack/blob/b5327e71f191a933b9378b2541eabf756e3d2215/ai-log/etapa-07.md#L1-L77) | Read the Stage 7 implementation description, AI conversations, decisions, challenges, and learning outcomes. |
| S7-R8 | The Stage 7 implementation commit is published on GitHub. | [Stage 7 – Implementation commit](https://github.com/Mushy17/NutriTrack/commit/b5327e71f191a933b9378b2541eabf756e3d2215) | Open the GitHub commit and verify that the Stage 7 implementation files are published. |

**Stage 7 implementation commit:** `b5327e71f191a933b9378b2541eabf756e3d2215`

**Validation status:** Stage 7 implementation and CRUD persistence have been verified. Automated evaluation attributes are present.

## Stage 8: Routing and Detail Page

NutriTrack now supports client-side navigation using React Router.

The application includes four routes:
- `/` – Dashboard with nutrition statistics, weekly analytics, entry management, and the Add Entry form.
- `/entries/:id` – Individual entry details loaded from the REST API using the ID from the URL.
- `/about` – Information about NutriTrack and the technologies used.
- `*` – A custom 404 page for unknown routes.

Navigation uses `Link` and `NavLink`, allowing users to move between pages without a full browser reload. The shared layout uses `Outlet` to display the selected page.

Entry detail pages display the name, type, category, calories, completion status, date, user, and entry ID. Invalid entry IDs display an error message and a link back to the dashboard.

The application's styling has been reorganized using CSS Modules. Each major component has its own `.module.css` file, while `index.css` contains shared theme variables and global styles.

The existing CRUD functionality, NutriTrack Insights dashboard, responsive design, and light/dark theme remain available.

All required `data-testid` attributes from Stages 7 and 8 have been preserved or added to support automated evaluation.


## Stage 8 Checklist

| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S8-R1 | Header navigation changes pages without a full reload. | [BrowserRouter – main.jsx L3-L11](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/main.jsx#L3-L11), [Routes – App.jsx L7-L18](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/App.jsx#L7-L18), [Navigation and Outlet – Layout.jsx L21-L35](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/Layout.jsx#L21-L35) | Click Dashboard and About. Verify the URL changes without a document reload in Network. |
| S8-R2 | Clicking an entry title opens its detail page with the correct data. | [EntryCard.jsx – Entry Link L51-L59](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/EntryCard.jsx#L51-L59), [EntryDetailPage.jsx – Detail Rendering L50-L88](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/EntryDetailPage.jsx#L50-L88) | Click an entry name and verify its details at /entries/:id. |
| S8-R3 | Direct refresh on a detail URL works; nonexistent IDs display an error. | [EntryDetailPage.jsx – useParams and API request L6-L29](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/EntryDetailPage.jsx#L6-L29), [Error and loading handling L30-L48](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/EntryDetailPage.jsx#L30-L48), [api.js – fetchEntry L47-L49](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/api.js#L47-L49) | Refresh /entries/1 and open /entries/999999 to verify the 404 error message. |
| S8-R4 | Unknown URLs display the custom application 404 page. | [App.jsx – Catch-all route L14](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/App.jsx#L14), [NotFoundPage.jsx L4-L18](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/NotFoundPage.jsx#L4-L18) | Open /test404 and verify Page Not Found and Back to Dashboard. |
| S8-R5 | Styles use CSS Modules, while index.css contains shared theme variables and global styles. | [EntryCard.module.css](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/EntryCard.module.css), [EntryForm.module.css](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/EntryForm.module.css), [DashboardPage.module.css L1-L66](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/DashboardPage.module.css#L1-L66), [index.css L1-L110](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/index.css#L1-L110) | Inspect the component CSS Modules and confirm that generated class names are scoped. Verify that index.css contains shared styles. |
| S8-R6 | Required data-testid attributes are preserved, and the detail route matches the entries resource. | [App.jsx – /entries/:id L12](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/App.jsx#L12), [Layout.jsx – nav L21](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/Layout.jsx#L21), [EntryCard.jsx – item and toggle L25-L41](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/EntryCard.jsx#L25-L41), [EntryCard.jsx – item-link L51-L59](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/EntryCard.jsx#L51-L59), [EntryDetailPage.jsx – detail and detail-title L50-L63](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/EntryDetailPage.jsx#L50-L63), [NotFoundPage.jsx – not-found L4-L9](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/pages/NotFoundPage.jsx#L4-L9), [EntryForm.jsx – Form attributes L93-L168](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/frontend/src/Components/EntryForm.jsx#L93-L168), [tw.json](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/tw.json) | Inspect data-testid attributes in DevTools and confirm the detail URL uses /entries/:id. |
| S8-R7 | README contains Stage 8 documentation, and the AI usage log is completed. | [README.md – Stage 8 L425-L443](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/README.md#L425-L443), [ai-log/etapa-08.md L1-L106](https://github.com/Mushy17/NutriTrack/blob/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff/ai-log/etapa-08.md#L1-L106) | Read the implementation description, AI conversations, testing notes, and reflection. |
| S8-R8 | Stage 8 implementation commit is published on GitHub. | [Stage 8 – Implementation commit](https://github.com/Mushy17/NutriTrack/commit/f9429b5f89010ed9a0ce44cbe6538af0a07a8bff) | Open the commit and verify its implementation files. |

**Stage 8 implementation commit:** `f9429b5f89010ed9a0ce44cbe6538af0a07a8bff`


## Stage 9: Own Backend with Node.js and Express

NutriTrack now uses a custom REST API built with Node.js and Express, replacing the previous json-server implementation.

### Backend Features

- Express 5 server running on port 3001.
- Five REST operations: GET all entries, GET entry by ID, POST, PATCH, and DELETE.
- Server-side validation for entry data.
- Correct HTTP status codes: 200, 201, 204, 400, 404, and 500.
- Centralized error handling with JSON error messages.
- CORS configuration for communication with the React frontend.
- Health check endpoint at `/health`.
- In-memory data storage, which resets when the backend restarts.

### Project Structure

- `backend/src/server.js` - Starts the Express server.
- `backend/src/app.js` - Configures middleware, routes, CORS, and error handling.
- `backend/src/routes/entries.js` - Implements the five REST operations.
- `backend/src/validation.js` - Validates entry data and IDs.
- `frontend/src/api.js` - Communicates with the backend and processes API errors.

### How to Run

Backend (Terminal 1):

```bash
cd backend
npm install
npm run dev
```

Frontend (Terminal 2):

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

Backend API: http://localhost:3001

Health endpoint: http://localhost:3001/health

### Testing

The API was tested independently using PowerShell HTTP requests.

Verified operations:
- GET `/entries` - HTTP 200
- GET `/entries/:id` - HTTP 200
- POST `/entries` - HTTP 201
- PATCH `/entries/:id` - HTTP 200
- DELETE `/entries/:id` - HTTP 204
- POST with invalid data - HTTP 400
- GET with nonexistent ID - HTTP 404

The React application was also tested for adding, updating, deleting, refreshing, and viewing entry details.

The frontend no longer requires json-server or db.json.

Data is temporarily stored in server memory. Database persistence will be implemented in Stage 10 using MariaDB.


## Stage 9 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | The Express backend starts on port 3001 using npm start or npm run dev. | [Backend scripts](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/package.json#L5-L9), [server.js](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/server.js#L1-L7) | Run npm ci and npm start in backend/, then open http://localhost:3001/health. |
| S9-R2 | All five REST routes work with the correct HTTP status codes. | [GET routes](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/routes/entries.js#L56-L64), [POST route](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/routes/entries.js#L66-L77), [PATCH route](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/routes/entries.js#L78-L93), [DELETE route](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/routes/entries.js#L95-L101) | Test GET, POST, GET by ID, PATCH and DELETE using PowerShell HTTP requests. Verify 200, 201 and 204 responses. |
| S9-R3 | Invalid data returns HTTP 400 with a JSON error message. | [Server-side validation](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/validation.js#L13-L85), [POST error response](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/routes/entries.js#L66-L71), [ID validation](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/routes/entries.js#L39-L54) | Send POST requests with an empty object or an empty name. Verify HTTP 400 and an error property in the JSON response. |
| S9-R4 | React works with Express, and json-server has been removed. | [Frontend package.json](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/frontend/package.json#L5-L27), [API client](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/frontend/src/api.js#L1-L50) | Run only the Express backend and React frontend. Test adding, toggling, deleting and refreshing entries. Verify that frontend/db.json and json-server are absent. |
| S9-R5 | The backend supports CORS for the frontend origin. | [CORS middleware](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/backend/src/app.js#L1-L11) | Open http://localhost:5173 and verify that API requests succeed without CORS errors in the browser console. |
| S9-R6 | README documents Stage 9 and the AI usage log is complete. | [README Stage 9](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/README.md#L462-L526), [Stage 9 AI log](https://github.com/Mushy17/NutriTrack/blob/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b/ai-log/etapa-09.md#L1-L113) | Read the backend architecture, setup instructions, testing section, conversations and reflection. |
| S9-R7 | The Stage 9 implementation commit is published on GitHub. | [Stage 9 implementation commit](https://github.com/Mushy17/NutriTrack/commit/42b4f5cc711eae6b5f583292efe25aadf6ed5a0b) | Open the commit and verify the backend files, frontend changes and documentation. |

**Stage 9 implementation commit:** `42b4f5cc711eae6b5f583292efe25aadf6ed5a0b`


## Stage 10: MariaDB Persistence and Full CRUD

Stage 10 introduces persistent data storage using MariaDB 11.4 and Docker Compose, replacing the in-memory storage implemented in Stage 9.

NutriTrack now uses a three-layer architecture:
- **Frontend:** React and Vite.
- **Backend:** Node.js and Express 5.
- **Database:** MariaDB 11.4 running in Docker.

All CRUD operations are performed through the Express REST API using parameterized SQL queries.

### Database Structure

The database schema is defined in `database/schema.sql` and contains three related tables:

- **users:** Stores user information, including ID, name, email and password hash.
- **categories:** Stores available categories, associated with either Meal or Activity.
- **entries:** Stores nutrition and physical activity records.

The `entries` table includes:
- `id` - Primary key, auto-incremented.
- `user_id` - Foreign key referencing users.
- `category_id` - Nullable foreign key referencing categories.
- `name` - Required entry name.
- `completed` - Boolean completion status.
- `type` - Meal or Activity.
- `calories` - Positive integer.
- `date` - Entry date.
- `created_at` - Creation timestamp.

Foreign keys maintain relational integrity. Deleting a user cascades to their entries, while deleting a category sets the corresponding category reference to NULL.

The schema initializes one demo user, eight categories and three sample entries.

### Docker and Data Persistence

MariaDB runs in a Docker container configured through `docker-compose.yml`.

A named Docker volume stores the database files, allowing data to persist after container restarts and recreation.

The project includes:
- `docker-compose.yml` - MariaDB service configuration.
- `database/schema.sql` - Tables, relationships and sample data.
- `.env.example` - Example Docker environment variables.
- `backend/.env.example` - Example backend environment variables.
- `.gitignore` - Excludes private `.env` files.

Environment variables are used to configure database credentials and connection settings.

### Database Connection

The Express backend connects to MariaDB using `mysql2/promise` and a connection pool defined in `backend/src/db.js`.

The backend loads environment variables through `dotenv`.

Before starting the HTTP server, the application checks database connectivity by executing `SELECT 1`.

If the connection fails, the backend reports an error instead of starting without database access.

### REST API

The following endpoints are available:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API availability |
| GET | `/entries` | Retrieve all entries |
| GET | `/entries/:id` | Retrieve an entry by ID |
| POST | `/entries` | Create an entry |
| PATCH | `/entries/:id` | Update an entry |
| DELETE | `/entries/:id` | Delete an entry |
| GET | `/categories` | Retrieve all available categories |

The backend uses parameterized SQL queries to prevent SQL injection.

SQL JOIN operations retrieve category names together with entry information.

Server-side validation checks required fields, valid values and entry IDs.

The API returns appropriate HTTP status codes, including 200, 201, 204, 400, 404 and 500.

During Stage 10, entries are associated with the demo user (ID 1). User authentication will be implemented in a later stage.

### Frontend Integration

The React frontend communicates with the Express API through `frontend/src/api.js`.

The dashboard retrieves entries and categories from MariaDB using asynchronous HTTP requests.

The `EntryForm` component supports both creating and editing entries.

Implemented functionality includes:
- Adding new meals and physical activities.
- Selecting categories retrieved from MariaDB.
- Editing entry names, types, categories and calories.
- Updating the completion status.
- Deleting entries permanently.
- Viewing entry details through React Router.
- Updating dashboard statistics after changes.
- Preserving the weekly NutriTrack Insights analytics.
- Maintaining responsive styling and light/dark themes.

The entry detail page includes Edit Entry and Delete Entry buttons.

The required `data-testid` attributes are preserved, including `detail-edit` and `detail-delete`.

The `tw.json` configuration includes the categories resource and a sample category ID.

### How to Run

Requirements:
- Node.js and npm.
- Docker Desktop with Docker Compose.

**1. Configure environment variables**

Create `.env` in the project root using `.env.example`.

Create `backend/.env` using `backend/.env.example`.

Ensure the MariaDB credentials match in both files.

**2. Start MariaDB**

From the project root:

```bash
docker compose up -d
docker compose ps
```

Wait until the database container reports a healthy status.

**3. Start the Express backend**

In a separate terminal:

```bash
cd backend
npm install
npm run dev
```

Backend API: http://localhost:3001

Health check: http://localhost:3001/health

Categories: http://localhost:3001/categories

**4. Start the React frontend**

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

**5. Validate the frontend**

From `frontend/`:

```bash
npm run lint
npm run build
```

### Persistence

Database records are stored in the Docker named volume.

To restart the database containers without deleting stored data:

```bash
docker compose down
docker compose up -d
```

**Important:** Do not use `docker compose down -v` unless you intentionally want to delete the database volume and its stored data.

### Testing and Validation

The following tests were completed successfully:

- MariaDB container starts and becomes healthy.
- All three database tables are created successfully.
- Demo user, categories and sample entries are initialized.
- Express connects to MariaDB successfully.
- GET `/entries` retrieves stored records.
- GET `/categories` retrieves database categories.
- POST creates an entry and returns the generated ID.
- PATCH modifies an existing entry.
- DELETE removes an entry permanently.
- Deleted entries return HTTP 404.
- Invalid entry IDs return HTTP 404.
- Invalid calorie values return HTTP 400.
- SQL injection input is stored as ordinary text without executing SQL commands.
- Data persists after restarting the Express backend.
- Data persists after stopping and restarting the Docker container.
- React supports adding, editing and deleting entries.
- Dashboard statistics and weekly analytics remain functional.
- `npm run lint` completes successfully.
- `npm run build` completes successfully.

### AI Usage

ChatGPT was used to assist with database architecture, Docker Compose configuration, MariaDB schema design, Express integration, parameterized SQL queries, React CRUD functionality and testing.

Implementation decisions, testing procedures and troubleshooting are documented in `ai-log/etapa-10.md`.

### Stage 10 Checklist

| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S10-R1 | MariaDB 11.4 runs through Docker Compose with persistent storage and a health check. | [Docker Compose configuration](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/docker-compose.yml#L1-L23) | Run `docker compose up -d` and `docker compose ps`. Verify the container becomes healthy and uses the named volume. |
| S10-R2 | The database contains users, categories and entries tables with primary keys, foreign keys and sample data. | [Database tables and relationships](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/database/schema.sql#L9-L43), [Seed data](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/database/schema.sql#L45-L87) | Inspect the database tables and verify the demo user, eight categories and three initial entries. |
| S10-R3 | Express connects to MariaDB using mysql2/promise, a connection pool and environment variables. | [Connection pool](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/db.js#L1-L12), [Connection verification](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/server.js#L1-L17) | Start the backend and verify the Connected to MariaDB message before the HTTP server starts. |
| S10-R4 | All five REST operations use MariaDB and parameterized SQL queries instead of in-memory storage. | [GET operations](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/routes/entries.js#L82-L98), [POST](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/routes/entries.js#L100-L131), [PATCH](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/routes/entries.js#L133-L186), [DELETE](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/routes/entries.js#L187-L198) | Test GET, POST, PATCH and DELETE using PowerShell. Restart Express and Docker Compose to verify persistence. |
| S10-R5 | Categories are retrieved from MariaDB through GET /categories, and entry queries include category names through LEFT JOIN. | [LEFT JOIN](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/routes/entries.js#L7-L22), [Categories route](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/routes/categories.js#L1-L14), [Router registration](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/backend/src/app.js#L18-L19) | Open /categories and /entries. Verify category records and names are returned. |
| S10-R6 | React loads database categories and supports creating and editing entries using a reusable controlled form. | [API categories request](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/frontend/src/api.js#L52-L54), [Dashboard loading](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/frontend/src/pages/DashboardPage.jsx#L45-L74), [Reusable form](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/frontend/src/Components/EntryForm.jsx#L23-L87) | Open the Dashboard, select database categories and create an entry. Edit an existing entry and verify the changes. |
| S10-R7 | The detail page supports Edit and Delete actions, preserves required test attributes and handles API errors. | [Edit and delete handlers](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/frontend/src/pages/EntryDetailPage.jsx#L57-L77), [Edit form](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/frontend/src/pages/EntryDetailPage.jsx#L107-L125), [Detail action buttons](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/frontend/src/pages/EntryDetailPage.jsx#L164-L190), [Evaluation configuration](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/tw.json#L1-L11) | Open an entry detail page, edit its values and delete a test entry. Verify the detail-edit and detail-delete attributes. |
| S10-R8 | The README documents Stage 10, and the AI usage log describes implementation, testing and challenges. | [README Stage 10](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/README.md#L507-L703), [AI usage log](https://github.com/Mushy17/NutriTrack/blob/ecf3d1711926892a4dce51e39be3056ba1b772aa/ai-log/etapa-10.md#L1-L137) | Review the setup instructions, database architecture, REST endpoints, testing results and AI usage documentation. |
| S10-R9 | The Stage 10 implementation is published on GitHub in a dedicated commit. | [Stage 10 implementation commit](https://github.com/Mushy17/NutriTrack/commit/ecf3d1711926892a4dce51e39be3056ba1b772aa) | Open the commit and verify the database, backend, frontend and documentation changes. |

**Stage 10 implementation commit:** `ecf3d1711926892a4dce51e39be3056ba1b772aa`

**Validation status:** All Stage 10 CRUD and persistence tests completed successfully.

## Stage 11: Authentication with JWT

Stage 11 introduces user authentication and authorization using JSON Web Tokens (JWT).

NutriTrack now supports user registration, login, logout, protected routes, and separate data for each authenticated user.

Passwords are securely hashed using bcryptjs and are never stored or returned as plain text.

### Backend Authentication

The Express backend implements three authentication endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate and generate a JWT |
| GET | `/auth/me` | Retrieve the currently authenticated user |

Registration accepts `nume`, `email`, and `parola`, as required by the Stage 11 specification.

Passwords are hashed using bcrypt with a cost factor of 10.

After successful registration or login, the backend generates a JWT containing the user's ID and email.

The JWT is signed using `JWT_SECRET` and expires after the configured duration, which is 2 hours by default.

The password hash is never included in API responses.

Authentication errors return appropriate HTTP status codes:
- 400 for invalid registration data.
- 401 for incorrect login credentials or invalid tokens.
- 409 for duplicate email addresses.

Incorrect passwords and nonexistent email addresses return the same error message.

### Authentication Middleware

The backend uses `backend/src/middleware/auth.js` to protect the `/entries` routes.

Every protected request must include the following HTTP header:

`Authorization: Bearer <token>`

The middleware verifies the token signature and expiration.

If the token is missing, invalid, or expired, the server returns HTTP 401.

The backend refuses to start if `JWT_SECRET` is missing or shorter than 32 characters.

### User Data Ownership

Each NutriTrack entry belongs to the authenticated user who created it.

The backend obtains the user ID exclusively from the verified JWT through `req.user.id`.

The previous `DEMO_USER_ID` constant from Stage 10 has been removed.

All entry operations are restricted to the authenticated user:

- GET `/entries` returns only the current user's entries.
- GET `/entries/:id` returns an entry only if it belongs to the current user.
- POST `/entries` assigns the authenticated user's ID.
- PATCH `/entries/:id` updates only the current user's entries.
- DELETE `/entries/:id` deletes only the current user's entries.

A user attempting to read, modify, or delete another user's entry receives HTTP 404.

The user ID supplied by the client is never trusted for determining ownership.

### Frontend Authentication

The React frontend uses an authentication context and protected routes.

New files include:

- `frontend/src/auth/AuthContext.jsx`
- `frontend/src/auth/authContext.js`
- `frontend/src/auth/useAuth.js`
- `frontend/src/auth/ProtectedRoute.jsx`
- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/pages/RegisterPage.jsx`
- `frontend/src/pages/AuthForm.module.css`

The API service stores the JWT in localStorage and automatically includes it in authenticated requests.

The authentication context manages the current user, login, registration, and logout.

When the application starts with a saved token, `/auth/me` verifies the session.

The protected routes redirect unauthenticated visitors to `/login` while preserving the originally requested destination.

The following routes require authentication:

- `/` – Dashboard.
- `/entries/:id` – Entry details.

The following routes remain public:

- `/login`
- `/register`
- `/about`
- `/how-to-use`

The application header displays the authenticated user's name and a Logout button.

The existing dashboard, weekly analytics, CRUD operations, responsive design, and light/dark theme remain available.

### Demo Accounts

Two demo accounts are configured for testing user data isolation.

| Name | Email | Password | Initial Entries |
|---|---|---|---|
| Ana Demo | ana@nutritrack.local | parola123 | 3 |
| Bogdan Demo | bogdan@nutritrack.local | parola123 | 2 |

Ana has three nutrition and activity entries.

Bogdan has two separate entries.

A newly registered user starts with an empty entries list and can create their own records.

### Environment Configuration

The backend requires the following JWT environment variables:

`JWT_SECRET` – A randomly generated secret with at least 32 characters.

`JWT_EXPIRES_IN` – Token expiration duration, set to `2h`.

The real JWT secret is stored in `backend/.env`, which is excluded from Git.

The `backend/.env.example` file contains a placeholder value for local configuration.

A new secret can be generated from the backend directory using:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### How to Run

Start MariaDB from the project root:

```bash
docker compose up -d
```

Start the Express backend:

```bash
cd backend
npm install
npm run dev
```

Start the React frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:5173

Unauthenticated visitors accessing the Dashboard are redirected to the Login page.

### Testing and Validation

The following tests were completed successfully:

- Register creates a new user with a bcrypt password hash.
- Login returns a valid JWT and public user information.
- Incorrect passwords return HTTP 401.
- Nonexistent email addresses return the same login error.
- Duplicate email addresses return HTTP 409.
- GET `/auth/me` identifies the authenticated user.
- GET `/entries` without a token returns HTTP 401.
- Ana sees only her three entries.
- Bogdan sees only his two entries.
- Accessing another user's entry through GET returns HTTP 404.
- Modifying another user's entry through PATCH returns HTTP 404.
- Deleting another user's entry through DELETE returns HTTP 404.
- Login and Logout work through the React interface.
- Refreshing the browser preserves a valid authenticated session.
- Accessing a protected route without authentication redirects to Login.
- Register automatically authenticates the newly created user.
- A new user starts with an empty Dashboard.
- Entries created by one user are not visible to other users.
- Existing CRUD functionality remains operational.
- `npm run lint` completes successfully.
- `npm run build` completes successfully.
- Backend JavaScript syntax checks complete successfully.

### Security Considerations

Authentication and data ownership are enforced on the backend, not only in React.

SQL queries use the authenticated user ID obtained from the verified JWT.

Passwords are stored as bcrypt hashes and never returned to the frontend.

JWT signing uses a secret excluded from version control.

For this educational project, JWTs are stored in localStorage. Production applications should consider more secure session storage mechanisms, such as appropriately configured HttpOnly cookies, to reduce token exposure to client-side scripts.

### AI Usage

ChatGPT assisted with JWT authentication architecture, bcrypt password hashing, Express middleware, user ownership validation, React authentication context, protected routes, login and registration forms, troubleshooting, and testing.

The implementation process, problems encountered, decisions, and learning outcomes are documented in `ai-log/etapa-11.md`.

### Stage 11 Checklist

| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S11-R1 | Registration creates a new user and stores the password as a bcrypt hash, never as plain text. | [Password hashing and INSERT](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/auth.js#L32-L68), [Public user response](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/auth.js#L25-L30) | Register a new user through POST /auth/register, then check password_hash in MariaDB. Verify that the password is not returned in the response. |
| S11-R2 | Incorrect credentials return HTTP 401 with the same generic message for an incorrect password and a nonexistent email. | [Login validation](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/auth.js#L80-L103) | Send POST /auth/login with an incorrect password and then with an unknown email. Both must return 401 and the same error message. |
| S11-R3 | Protected routes reject missing or invalid JWT tokens with HTTP 401. | [Protected entries route](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/app.js#L19-L21), [Authentication middleware](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/middleware/auth.js#L3-L30) | Call GET /entries without Authorization and with an invalid Bearer token. Both requests must return 401. |
| S11-R4 | Each authenticated user can access only their own entries. | [User-filtered entries list](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L81-L89), [Entry ownership on creation](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L115-L129) | Log in as Ana and Bogdan. Confirm that each account displays only its own records. |
| S11-R5 | Accessing another user's entry returns HTTP 404 for GET, PATCH, and DELETE. | [Ownership validation and 404](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L29-L56), [GET and PATCH](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L91-L96), [PATCH and DELETE ownership checks](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L132-L196) | Authenticate as Bogdan and attempt to read, modify, and delete an entry owned by Ana. All three requests must return 404. |
| S11-R6 | The owner ID comes exclusively from the verified JWT through req.user.id, never from client-provided data. | [JWT user extraction](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/middleware/auth.js#L13-L25), [List filtering](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L81-L89), [Create ownership](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L115-L129), [Update and delete ownership](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/backend/src/routes/entries.js#L167-L196) | Inspect backend/src/routes/entries.js. Verify that DEMO_USER_ID and req.body.user_id are not used to determine ownership. |
| S11-R7 | Login works through React, refreshing the page preserves the session, and Logout clears authentication. | [Login form](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/frontend/src/pages/LoginPage.jsx#L11-L43), [Session restoration and logout](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/frontend/src/auth/AuthContext.jsx#L5-L41), [Logout button](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/frontend/src/Components/Layout.jsx#L11-L17), [Logout test ID](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/frontend/src/Components/Layout.jsx#L47-L59) | Sign in using the Login page, refresh the browser, and verify that the session remains active. Click Logout and confirm that protected pages require authentication again. |
| S11-R8 | The README documents Stage 11 and the AI usage log is completed. | [README Stage 11](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/README.md#L723-L921), [AI usage log](https://github.com/Mushy17/NutriTrack/blob/673bae12558d3d912f69e149bc9997c152465bbd/ai-log/etapa-11.md#L1-L189) | Review the authentication documentation, configuration, testing results, AI conversations, challenges, and learning outcomes. |
| S11-R9 | The Stage 11 implementation was committed and pushed to GitHub. | [Stage 11 implementation commit](https://github.com/Mushy17/NutriTrack/commit/673bae12558d3d912f69e149bc9997c152465bbd) | Open the commit and verify the backend, frontend, database, and documentation changes. |

**Stage 11 implementation commit:** `673bae12558d3d912f69e149bc9997c152465bbd`

**Validation status:** All Stage 11 authentication, authorization, session persistence, user isolation, lint, build, and backend syntax checks completed successfully.

## Stage 12: Docker Compose

Stage 12 introduces full application containerization using Docker Compose.

NutriTrack now runs as three connected services:
- **Frontend:** React application built with Vite and served by nginx.
- **Backend:** Node.js 22 and Express REST API.
- **Database:** MariaDB 11.4 with persistent storage.

The complete application can be started using a single command.

### Docker Architecture

| Service | Container | Port |
|---|---|---|
| Frontend | nutritrack-frontend | 8080 |
| Backend | nutritrack-backend | 3001 |
| Database | nutritrack-db | 3306 |

The backend connects to MariaDB through the Docker network using `DB_HOST=db`.

The frontend communicates with the backend through `http://localhost:3001`.

### Docker Configuration

The backend uses `backend/Dockerfile` with Node.js 22 Alpine, production dependencies, and a non-root user.

The frontend uses a multi-stage Dockerfile:
1. Node.js builds the React application.
2. nginx serves the generated static files.

The nginx configuration includes `try_files`, allowing React Router pages to load correctly after refreshing the browser.

Docker Compose manages service dependencies, database health checks, environment variables, and persistent storage.

The backend automatically retries the MariaDB connection during startup.

### How to Run

Copy the root environment template:

```bash
cp .env.example .env
```

For real use, replace the example database passwords and JWT secret with private values before starting the application.

Build and start all containers:

```bash
docker compose up --build -d
```

Application: http://localhost:8080

API: http://localhost:3001

Check the running services:

```bash
docker compose ps
```

Stop the application without deleting data:

```bash
docker compose down
```

Restart the application:

```bash
docker compose up -d
```

### Persistence

MariaDB stores application data in the Docker volume `db_data`.

The volume survives `docker compose down` and container recreation.

Running `docker compose down -v` deletes the database volume and its stored data.

### Validation

The following tests completed successfully:

- All three Docker services start correctly.
- MariaDB reports a healthy status.
- The backend connects successfully to MariaDB.
- The frontend is accessible on port 8080.
- JWT authentication works through the containerized application.
- Dashboard data loads correctly.
- React Router detail pages work after a browser refresh.
- Newly created entries survive Docker Compose restarts.

### AI Usage

ChatGPT assisted with Dockerfile creation, Docker Compose configuration, nginx routing, environment variables, backend database connection retries, and testing.

The implementation process is documented in `ai-log/etapa-12.md`.


### Stage 12 Checklist

| ID | Requirement | Evidence (exact code lines) | How to check |
|---|---|---|---|
| S12-R1 | A clean clone starts all three services using Docker Compose. | [Compose services](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/docker-compose.yml#L1-L56), [Backend Dockerfile](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/backend/Dockerfile#L1-L17), [Frontend Dockerfile](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/frontend/Dockerfile#L1-L23) | Clone the repository, copy .env.example to .env, run docker compose up --build -d, then docker compose ps. |
| S12-R2 | The application is accessible on port 8080 and JWT authentication works. | [Backend CORS and port](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/docker-compose.yml#L27-L38), [Frontend API URL and port](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/docker-compose.yml#L43-L51) | Open http://localhost:8080 and log in using Ana Demo. Verify that the Dashboard loads. |
| S12-R3 | Refreshing a React Router detail page does not return nginx 404. | [nginx SPA fallback](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/frontend/nginx.conf#L6-L9) | Open http://localhost:8080/entries/1 while authenticated and refresh the browser. |
| S12-R4 | Database records survive Docker Compose shutdown and restart. | [MariaDB persistent volume](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/docker-compose.yml#L13-L15), [Named volume declaration](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/docker-compose.yml#L55-L56) | Create an entry, run docker compose down and docker compose up -d, then verify that the entry still exists. |
| S12-R5 | .env.example is committed, while private .env files are excluded from Git. | [Environment example](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/.env.example#L1-L11), [Git ignore rules](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/.gitignore#L4-L8) | Verify that .env.example is available in the repository and git ls-files does not list private .env files. |
| S12-R6 | Both backend and frontend package-lock.json files are committed. | [Backend lockfile](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/backend/package-lock.json#L1-L10), [Frontend lockfile](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/frontend/package-lock.json#L1-L10), [Backend npm ci](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/backend/Dockerfile#L7-L9), [Frontend npm ci](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/frontend/Dockerfile#L5-L7) | Verify that both lockfiles exist on GitHub and that Docker builds install dependencies successfully. |
| S12-R7 | README documents Stage 12 and the AI usage log is completed. | [README Stage 12](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/README.md), [AI usage log](https://github.com/Mushy17/NutriTrack/blob/5a89e654d6f027e69d07903bb6eeaa8256015338/ai-log/etapa-12.md#L1-L20) | Review the Docker documentation, setup instructions, testing results, AI conversations, and learning outcomes. |
| S12-R8 | The Stage 12 implementation was committed and pushed to GitHub. | [Stage 12 implementation commit](https://github.com/Mushy17/NutriTrack/commit/5a89e654d6f027e69d07903bb6eeaa8256015338) | Open the commit and inspect the Dockerfiles, Docker Compose configuration, nginx configuration, README, and AI log. |

**Stage 12 implementation commit:** `5a89e654d6f027e69d07903bb6eeaa8256015338`

**Validation:** Docker Compose startup, authentication, React Router refresh, and database persistence tested successfully. Clean-clone startup and authentication also verified.


## Status

- [x] Stage 1: Static HTML and CSS mockup
- [x] Stage 2: JavaScript data model and immutable operations
- [x] Stage 3: React application setup with Vite
- [x] Stage 4: React components and props
- [x] Stage 5: State management and user interactions
- [x] Stage 6: Data fetching from a mock REST API
- [x] Stage 7: Form and validation with persistent CRUD operations
- [x] Stage 8: Routing and detail page
- [x] Stage 9: Own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: Authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation


