# Excel-bro — Development History & Engineering Notes

> Repository: [monsocheat/excelbro](https://github.com/monsocheat/excelbro)  
> Live site: [excelbro.vercel.app](https://excelbro.vercel.app)  
> Default branch reviewed: `main`  
> Documentation snapshot: 6 December 2026

This document records the repository's development direction, current structure, notable implementation decisions, and **every commit visible in the repository's Git history at the time of review**. It is intended as a living engineering log. Add a dated entry whenever a meaningful feature, fix, refactor, deployment change, or architectural decision is made.

## 1. Project overview

Excel-bro is a Khmer-language Excel learning website. Its purpose is to make Excel formulas, functions, shortcuts, articles, and learning material easier to understand through Khmer explanations and practical examples.

The project began as a Next.js website inspired by the information architecture of ExcelJet. The repository README describes it as a Khmer-language Excel learning site built with Next.js App Router and Tailwind CSS.

### Current repository facts

- Repository: `monsocheat/excelbro` (public)
- Default branch: `main`
- Main technology: JavaScript, Next.js 14.2.5, React 18, Tailwind CSS 3
- Routing: Next.js App Router using the `app/` directory
- Main content and navigation data: `lib/data.js`
- Reusable UI: `components/`
- Content pages: `app/`
- Images and static assets: `public/images/`
- Production URL recorded in the repository: https://excelbro.vercel.app
- The reviewed repository snapshot contains 116 tree entries and 27 commits reachable from `main`.

## 2. Technology and development commands

The current `package.json` defines:

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production application |
| `npm start` | Start the production server |
| `npm run lint` | Run the configured Next.js lint command |

Dependencies observed in the repository:

- `next@14.2.5`
- `react@^18`
- `react-dom@^18`
- Tailwind CSS 3, PostCSS, and Autoprefixer

The interface uses the Kantumruy Pro Khmer font (with Hanuman fallback referenced in the original global stylesheet). UI components are hand-built; the README says no external UI component library is used.

## 3. Current source-code map

| Path | Responsibility / observed contents |
|---|---|
| `app/layout.jsx` | Root layout, global CSS, site metadata, Khmer document language |
| `app/page.jsx` | Homepage composition |
| `app/globals.css` | Tailwind directives and global styling |
| `app/functions/` | Function index and individual Excel function pages |
| `app/formulas/` | Formula index and formula topic pages |
| `app/articles/` | Article index and individual articles |
| `app/about/`, `app/contact/` | About and contact pages |
| `app/privacy/`, `app/terms/` | Privacy and terms pages |
| `app/sitemap/` | Human-readable sitemap page |
| `app/shortcuts/` | Excel shortcuts page |
| `app/login/` | Login placeholder/page |
| `components/Navbar.jsx` | Responsive site navigation |
| `components/Hero.jsx` | Homepage hero and search/topic entry area |
| `components/LearningPaths.jsx` | Homepage learning-path section |
| `components/PageShell.jsx` | Shared wrapper for inner pages, navigation, footer, breadcrumbs |
| `components/ListingPage.jsx` | Reusable listing layout |
| `components/DetailPage.jsx` | Reusable structured content/detail layout |
| `components/VideoDetailPage.jsx` | Reusable video detail layout |
| `components/FormulaCard.jsx`, `VideoCard.jsx`, `ArticleRow.jsx` | Reusable homepage/list content elements |
| `components/Footer.jsx` | Site footer |
| `components/TopicCategories.jsx` | Topic category section |
| `lib/data.js` | Shared Khmer navigation, homepage, and footer content |
| `lib/functions/getArticles.js` | Reads article/function content entries from the app directory |
| `lib/functions/generateMetadata.js` | Builds page metadata from content metadata |
| `lib/functions/jsxToText.js` | Converts JSX content to plain text for metadata fallback |
| `lib/config.js` | Shared base URL configuration |
| `public/images/` | Learning examples and homepage artwork |

This is a map of the reviewed `main` snapshot, not a guarantee that every file is production-complete. Some routes (for example login and the financial formula category) appear to be early-stage or placeholder implementations.

## 4. Development milestones

### Phase A — Initial website foundation (31 May 2026)

The first commit established the Next.js application, Tailwind setup, root layout, Khmer styling, homepage, navigation, footer, shared data, and reusable homepage cards/sections. This created the base on which the learning content was added.

### Phase B — Shared page layouts and site information (9 June 2026)

Reusable inner-page components were introduced: `PageShell`, `ListingPage`, `DetailPage`, and `VideoDetailPage`. About, contact, privacy, terms, and sitemap pages followed. The navigation vocabulary was refined, including the Khmer label used for shortcuts.

### Phase C — Learning content expansion (10–29 June 2026)

The project added article pages and reusable detail-page capabilities, including support for images, notes, warnings, and structured sections. Formula pages and Excel function pages were added, including lookup/reference topics such as ADDRESS, HLOOKUP, LOOKUP, VLOOKUP, XLOOKUP, SEARCH, SUMPRODUCT, and IMAGE. The function/article listing code began moving toward shared directory-reading helpers.

A shortcuts page was also added during this period. A later merge commit records the integration of work from the main branch and a CodeSpaces Git test.

### Phase D — Metadata and content-rendering maintenance (29 October 2026)

The metadata helper was improved, and `jsxToText.js` was introduced to convert JSX-based descriptions into plain text where metadata needs a string. The HLOOKUP page also exposed a nested-link problem: a description containing a Next.js Link was rendered inside a listing card that was itself a Link. That creates invalid nested anchor markup and can cause a hydration mismatch. The later fix added/adjusted metadata fields and removed the invalid nested-link pattern.

### Phase E — Homepage redesign (3–6 December 2026)

The homepage hero was redesigned, including popular-topic links and a new background image. The hero background was adjusted to behave differently on desktop and mobile so the mobile layout could use a cleaner gradient treatment.

The navigation was redesigned for responsive use, with search and login actions and active-route awareness. A follow-up refinement removed the redundant Home item and adjusted the desktop navigation fit.

A responsive Learning Paths section was created and then added to the homepage. Pull request #1, **Redesign home page**, merged this work into `main` on 6 December 2026.

## 5. Complete commit register

The following register includes all 27 commits returned by the GitHub commits endpoint for `main` at the documentation snapshot. Entries are listed newest first, matching GitHub's history order. Dates are shown in Cambodia time (UTC+7). Commit messages are retained as written; notes summarize the observed commit message and changed files. **Author** and **committer** are shown separately using Git's recorded commit metadata; GitHub account handles are included where GitHub associates the commit with an account.

| # | Date (UTC+7) | Commit | Author (Git identity) | GitHub account | Committer (Git identity) | GitHub account | Commit message | Development note |
|---:|---|---|---|---|---|---|---|---|
| 1 | 06 Dec 2026 17:37 | [0188833](https://github.com/monsocheat/excelbro/commit/01888338fb099fad3a0e074be0518654e7de6ef7) | monsocheat | @monsocheat | GitHub | @web-flow | Merge pull request #1 from monsocheat/Redesign-home-page — Redesign home page | Merge commit for PR #1. Integrates the redesigned hero and navbar, the Learning Paths component, homepage integration, and hero background asset. |
| 2 | 06 Dec 2026 17:07 | [5942454](https://github.com/monsocheat/excelbro/commit/59424542f2a2807282a599361f566dd0f4a9a9e3) | socheat | @monsocheat | socheat | @monsocheat | add LearningPaths.jsx to homepage | Imports and renders `LearningPaths` in `app/page.jsx`; connects the new section to the homepage. |
| 3 | 06 Dec 2026 16:35 | [0bf63b5](https://github.com/monsocheat/excelbro/commit/0bf63b5966e6ffec1215c8695ad7f199c11befd7) | monsocheat | @monsocheat | monsocheat | @monsocheat | Add responsive Learning Paths section | Creates `components/LearningPaths.jsx` with learning-path content and responsive presentation. |
| 4 | 06 Dec 2026 16:32 | [1d40579](https://github.com/monsocheat/excelbro/commit/1d405795bbed0707a6818737be41183f3cf50d97) | socheat | @monsocheat | socheat | @monsocheat | fix the Navbar to fit and look ok for desktop, remove home link. | Removes the duplicate Home navigation item and adjusts the navigation arrangement for desktop. |
| 5 | 06 Dec 2026 16:03 | [4ad11f0](https://github.com/monsocheat/excelbro/commit/4ad11f0d01d8051cc4a6b79823bd5ed10612a408) | monsocheat | @monsocheat | monsocheat | @monsocheat | Redesign responsive navbar with search and login actions | Reworks `Navbar.jsx`; adds route-aware navigation and search/login actions with responsive behavior. |
| 6 | 06 Dec 2026 16:01 | [0419377](https://github.com/monsocheat/excelbro/commit/0419377a2f752f76c7fdf191a68c0de02c432d99) | socheat | @monsocheat | socheat | @monsocheat | add hero.jsx background and remove left table column. fix background appearant when on desktop show background and swich to gradient background on moblie to prevent wierd looking. | Updates the hero layout and background treatment; adds `public/images/hero-background.png`; removes the left-side table/column element described in the commit. |
| 7 | 06 Dec 2026 14:22 | [02ec26e](https://github.com/monsocheat/excelbro/commit/02ec26e9c89fd12317d5126b4525fe0e3e16e05e) | socheat | @monsocheat | socheat | @monsocheat | Change formula page.jsx to same with function page.jsx | Refactors the formula index to use the shared article-entry and metadata helpers like the function index; adds horizontal padding to the PageShell breadcrumb area. |
| 8 | 03 Dec 2026 22:43 | [1bd2526](https://github.com/monsocheat/excelbro/commit/1bd252697734156d2357e05ef69231b39cc1cd41) | monsocheat | @monsocheat | monsocheat | @monsocheat | Redesign homepage hero section | Rebuilds the hero section with a larger layout and popular Excel topic links. |
| 9 | 29 Oct 2026 19:42 | [de051a0](https://github.com/monsocheat/excelbro/commit/de051a0e5caf612d63efbadce9221331a5788d3a) | socheat | @monsocheat | socheat | @monsocheat | Fix hydration failed due to getArticle.js The HLOOKUP description is JSX with a <Link> inside, and ListingPage puts it inside a card that is already a <Link>. That gives <a><p><a>…</a></p></a>, which is invalid HTML. The browser repairs it differently from React, so hydration fails. | Fixes the nested-anchor/hydration issue in the HLOOKUP listing data; improves JSX-to-text handling in the article helper and removes an obsolete template route while completing XLOOKUP content. |
| 10 | 29 Oct 2026 18:09 | [b611516](https://github.com/monsocheat/excelbro/commit/b61151661bbde005732d28749dd7b14b6878853f) | socheat | @monsocheat | socheat | @monsocheat | correcting label | Corrects breadcrumb/category labels on lookup-related pages and cleans up temporary/template files and imports. |
| 11 | 29 Oct 2026 17:45 | [757996b](https://github.com/monsocheat/excelbro/commit/757996b0d46dc207eedee4dbd9632b5a019db56c) | socheat | @monsocheat | socheat | @monsocheat | add import jsxToText fallback | Adds the JSX-to-text metadata fallback and updates the metadata helper; adds XLOOKUP content/page and adjusts metadata/content fields on lookup function pages. |
| 12 | 29 Oct 2026 17:42 | [5d23b9d](https://github.com/monsocheat/excelbro/commit/5d23b9d843e65d470fda1a44164b3b62d57e73c5) | socheat | @monsocheat | socheat | @monsocheat | fix metadata function and add jsxToText.js | Introduces `lib/functions/jsxToText.js` and revises metadata generation so JSX descriptions can be represented as plain text; cleans HLOOKUP imports. |
| 13 | 29 Oct 2026 15:43 | [8e6cee3](https://github.com/monsocheat/excelbro/commit/8e6cee377406917da12f80432b73c49a8c7dffb3) | socheat | @monsocheat | socheat | @monsocheat | ain | Updates package-lock dependency resolution. The commit message is unclear, so the purpose should be confirmed from the original development context if important. |
| 14 | 29 Jun 2026 12:22 | [6be3d66](https://github.com/monsocheat/excelbro/commit/6be3d6691111c07d1e28389f25250d4224a0c1e9) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | Merge branch 'main' of https://github.com/monsocheat/excelbro — update gitw — w | Merge commit; includes the shortcuts page and package-lock changes visible in the merge result. |
| 15 | 29 Jun 2026 12:21 | [7f63126](https://github.com/monsocheat/excelbro/commit/7f6312680977bc5547058fcfdb7bd5d120c60dcb) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | fix functions pages and add conten.jsx | Moves function detail content into dedicated `content.jsx` modules, updates function/article listing helpers and pages, and adds/updates lookup-related function content. |
| 16 | 26 Jun 2026 09:57 | [ffa1866](https://github.com/monsocheat/excelbro/commit/ffa18661b6258801153ac60c0a2f1f486afde546) | monsocheat | @monsocheat | monsocheat | @monsocheat | git test on code space add sortcut page | Adds the initial shortcuts page and includes package-lock changes from the CodeSpaces Git test. |
| 17 | 18 Jun 2026 21:45 | [d6a983e](https://github.com/monsocheat/excelbro/commit/d6a983e9bc381e66775d7ada786344af88b67e07) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add: function page | Adds function pages including IMAGE, SEARCH, SUMPRODUCT and lookup-related pages; updates detail-page rendering for section notes and warning content and adds example images. |
| 18 | 15 Jun 2026 20:19 | [48a7629](https://github.com/monsocheat/excelbro/commit/48a7629a50fda897d141b205296c20e221d0728c) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add: formulas page | Adds the formulas index and several formula topic pages, including financial, sequence-of-days, combining worksheets, and counting rows; improves the listing grid and adds an article description. |
| 19 | 15 Jun 2026 19:14 | [a1fe7bc](https://github.com/monsocheat/excelbro/commit/a1fe7bcbe7111f3295088c228b36dcf659ccca64) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add: tabel section, warning section, in pageshell.jsx | Extends `DetailPage` with table/warning-style content support and introduces a reusable article-discovery helper; adds supporting images. |
| 20 | 15 Jun 2026 16:13 | [13defe2](https://github.com/monsocheat/excelbro/commit/13defe2e07fd94f9822546157134d136d41bf661) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | fix detailed array in excel | Improves the Arrays in Excel article and its rendering, including note handling and array example images. |
| 21 | 10 Jun 2026 22:02 | [a06b589](https://github.com/monsocheat/excelbro/commit/a06b589f8ec8bfc2b8d28c582881fa9457ec87c5) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add new page : all article pages, fix: DetailPage.jsx | Adds the article index and multiple article detail pages; improves the shared DetailPage component and adds an article example image. |
| 22 | 09 Jun 2026 21:14 | [5035108](https://github.com/monsocheat/excelbro/commit/5035108af8c7d611bb02178c868d4ea9b12463af) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add new page : terms, sitemap | Adds the terms page and human-readable sitemap page. |
| 23 | 09 Jun 2026 20:55 | [7dbe97e](https://github.com/monsocheat/excelbro/commit/7dbe97e1b40652aa20b73b4271a7b6472eb7a1fb) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add new page : privacy page | Adds the privacy page and makes small spacing adjustments to About and Contact pages. |
| 24 | 09 Jun 2026 20:11 | [c64b37c](https://github.com/monsocheat/excelbro/commit/c64b37c0dd028eefffd143ff35ab2130a3c6e748) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add new page : contact page | Adds the Contact page and its initial client-side submission state/UI. |
| 25 | 09 Jun 2026 19:48 | [913c30e](https://github.com/monsocheat/excelbro/commit/913c30ebfd898db96bd0437e039ad18c979be6f2) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add new page : about page | Adds the About page and updates the shared PageShell breadcrumb wording. |
| 26 | 09 Jun 2026 19:09 | [608fbe2](https://github.com/monsocheat/excelbro/commit/608fbe2f702cf57cd208fb95c87575b753108ff4) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | add new components : PageShell.jsx, ListingPage.jsx, DetailPage.jsx, VideoDetailPage.jsx | Creates the shared inner-page wrapper, listing layout, detail layout, and video detail layout; adjusts homepage wording and navigation data. |
| 27 | 31 May 2026 11:42 | [7db76fb](https://github.com/monsocheat/excelbro/commit/7db76fb076576c984945538dd7bcddea4e628655) | Socheat Hour | @monsocheat | Socheat Hour | @monsocheat | initial commit first time | Creates the initial application: Next.js/Tailwind configuration, homepage, navbar, footer, cards, topic categories, shared Khmer data, global styles, root layout, and README. |

### Commit-history interpretation notes

- The register contains 27 commits reachable from `main` at the time this file was written. A later update should refresh the count and append newly merged commits.
- Merge commits are included because they are real commits in the branch history. Their changes may also be represented by the feature commits listed immediately before them; do not count merge commits as separate feature implementations.
- The commit register summarizes changed paths and visible diffs. It does not claim that every line of every historical patch has been reproduced in this document.
- The short commit hash is shown for readability; each link opens the full commit SHA and GitHub diff.

## 6. Branch and pull-request record

Branches observed during review:

- `main` — default branch; current production/integration baseline.
- `Redesign-home-page` — feature branch merged into main through PR #1.
- Several CodeSpaces and Copilot task branches were also present. Their existence does not imply their changes are part of `main`.

Pull request observed:

- [PR #1 — Redesign home page](https://github.com/monsocheat/excelbro/pull/1)
- Status: merged and closed
- Base: `main`
- Head: `Redesign-home-page`
- PR description: redesign Navbar, redesign Hero, add Learning Paths section
- Merge commit: `01888338fb099fad3a0e074be0518654e7de6ef7`

## 7. Engineering notes and recommendations

These are follow-up notes based on the source tree and commit history. They are recommendations, not claims that the work has already been completed.

### 7.1 Keep content separate from page layout

The move toward `content.jsx` plus a reusable `DetailPage` is a useful pattern. Continue to keep each lesson's content close to its route while keeping rendering behavior in shared components. Avoid copying large page-layout blocks between lesson pages.

### 7.2 Keep metadata plain-text safe

Some lesson descriptions are JSX because they contain inline links. Metadata descriptions should be plain strings. Use the existing `jsxToText` helper only as a fallback, and ensure it handles fragments, arrays, links, and other React nodes safely. Do not render nested links inside clickable listing cards.

### 7.3 Treat responsive design as a requirement

The December homepage work explicitly addresses desktop and mobile differences. Continue to test the navbar, hero background, learning-path cards, and search controls at narrow mobile widths, tablet widths, and desktop widths. Avoid relying only on desktop screenshots.

### 7.4 Complete the Learning Paths experience

The current component is a homepage section; the actual learning-path destination pages have not been established in the reviewed tree. Before linking the cards to real learning journeys, define the learning-path data model, route structure, lesson progression, completion state, and how progress will be saved. Until then, make unfinished destinations clearly non-functional or link only to existing content.

### 7.5 Add automated quality checks

The current package scripts expose build and lint commands, but this review did not run them. Recommended next steps:

1. Confirm `npm run build` succeeds locally and in Vercel.
2. Check whether the current `next lint` script is supported by the installed Next.js version; if not, migrate to a supported ESLint command.
3. Add a GitHub Actions workflow for pull requests and pushes to `main`.
4. Add route checks for important pages and basic component tests for navigation and content rendering.
5. Treat build failures and hydration warnings as merge blockers.

### 7.6 Improve content discovery and maintainability

The project currently discovers some content by reading route folders. Keep this behavior predictable: validate required metadata, sort entries deterministically, ignore non-content folders, and surface malformed content during development rather than silently omitting it. Consider a central content schema as the number of lessons grows.

### 7.7 Accessibility and usability

Check semantic heading order, keyboard navigation, visible focus styles, accessible names for icon-only controls, form labels, color contrast, and mobile menu behavior. Search and login actions should communicate their real behavior and should not appear complete until their destination or functionality exists.

### 7.8 Security and operational configuration

Keep secrets and local environment files out of Git. Use environment variables for deployment-specific URLs and service credentials. Review the contact form before connecting it to a backend so submissions are validated, rate-limited, and handled with a clear privacy notice.

## 8. Testing and verification status

This document was prepared by reviewing GitHub repository metadata, the `main` commit list, the current source tree, README, package manifest, pull request #1, and commit diffs.

**No local install, lint, production build, browser test, or Vercel deployment test was run as part of preparing this document.** Therefore, this document is a source-history and engineering review, not a certification that the current site builds or that every route works.

## 9. How to maintain this document

When work is completed:

1. Add a new dated entry to the Development milestones section.
2. Add the commit to the Complete commit register with its full SHA link, message, and a short factual note.
3. Record the related branch and pull request when applicable.
4. Update the source-code map when files or responsibilities change.
5. Record test results explicitly: command, environment, date, and pass/fail result.
6. Keep recommendations separate from completed work.

**Last reviewed:** 6 December 2026  
**History coverage:** 27 commits reachable from `main` at review time.
