# Assignment 5: Provided Routed-Data Scenarios

Pick one scenario and copy its goal into the Plan Before Building section of your submission template.

You may change names, wording, and colors, but keep every required item from the assignment. Optional extra features do not replace required work.

**Your data source.**

These JSON files are the data source for every scenario. They are already in `public/data/` in the starter, so the development server and your live site both serve them. Load yours with `fetch`; importing the array directly does not demonstrate asynchronous loading. Fetch with the base path, such as `${import.meta.env.BASE_URL}data/books.json`, so the same code works on your live site.

- Every record has an `id`, `title`, `creator`, `category`, `minutes`, and `description`; use `id` in detail URLs.
- Use [empty](public/data/empty.json) and [incomplete](public/data/incomplete.json) for controlled checks of the empty state and missing fields.
- To see a request failure, turn on Offline in the DevTools Network tab, or fetch a path that does not exist during a local test, then restore the working version.
- To check stale responses, turn on Slow 4G and switch quickly between two valid detail IDs. The newest route must decide the displayed data even if an earlier response finishes later.

**Begin and check.**

1. Choose your scenario and copy its goal into your plan.
2. Copy its suggested routes into your route map, or write equivalent meaningful routes.
3. Test a direct visit to every route before connecting data.
4. Fetch your JSON and build the loading, success, empty, error, and recovery states.
5. Compare an ID from the file with an ID that does not exist and record both results.
6. Test Back and Forward, refresh on the live site, keyboard and focus behavior, and rapid route changes.
7. Write at least three routing or asynchronous tests and record what you actually saw.

Saved lists, logins, a backend, and a complex form are not Assignment 5 requirements.

## Book Catalog (Recommended)

- Who uses it: Alex, a reader who wants to share a particular fictional book view.
- Goal: Browse the collection, search by text, and open a bookmarkable detail page.
- Data: [Fictional books](public/data/books.json), in `public/data/books.json`.
- Suggested routes: /books for browse; /search?q=robot for search; /books/:id for detail; a separate not-found page.

My video covers:
☐  Direct navigation by URL, refresh, and browser back and forward.
☐  Not-found or request-failure recovery.
☐  One route-controlled request traced from the URL to the displayed data.
☐  How rapid navigation avoids stale results, with a check.
☐  One automated test, run and explained, and the improvement.
☐  My AI assistance or nonuse and how I verified the submitted work.
