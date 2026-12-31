# Atharva Sharma Portfolio

> This file records the earlier frontend phases. The current RAG integration and remaining setup are recorded at the end; `README.md` has the run instructions.

## Product direction

Build a minimal, deployable portfolio around the standalone floating-topic concept. The landing page keeps the interactive topic field, but replaces the question-mark artwork with a clickable Ask card based on the linked chat reference. Clicking the card or Ask topic opens a working chat interface.

The first frontend pass includes sample portfolio answers. It clearly marks them as demo responses. The real Hybrid RAG API will be connected after the frontend interaction is settled.

## Stack

- Next.js 16.5.3 with the App Router
- React 19.3.1 and TypeScript 5.9
- Next.js server runtime for the portfolio RAG route
- CSS Modules are unnecessary for this one-page interface, so the app uses one global stylesheet and no UI dependency

## Landing page

- Minimal theme options, cycling through white and black, red and black, black and white, and blue and white
- Floating labels for profile, projects, education, internship, retrieval, and collaboration; system reduced-motion preferences are respected
- Hybrid RAG and plealine shown as prominent project topics, followed by Image Privacy Shield, Skill Connect, and Mumbai Green Pulse
- A collapsed Ask launcher in the center. The chat window stays closed until a visitor clicks the launcher or Ask control.
- An expanded chat panel inside the landing field, with a close control, assistant identity, conversation bubbles, and a working message composer. Floating topics move to the sides to give it room.
- A plain background behind the open chat, using the selected color theme
- Larger floating labels spread across the landing page to fill the viewport
- Field guide dialogs for floating topics
- Reduced-motion support through the visitor’s system preference
- Responsive layout for desktop and phone

## Chat interaction

The Ask section explains that the live assistant will answer through Atharva’s own Hybrid RAG. The current chat accepts questions and shows labeled sample responses for portfolio topics such as Hybrid RAG, plealine, projects, tech stack, and internship experience. Unknown questions get a clear demo-mode notice. No request is sent to an API in this pass.

The Back button returns from the expanded chat to the normal landing field. Topic dialogs still close with Escape or a click outside.

## Later RAG connection

After the frontend is reviewed, point the Ask form at the existing Hybrid RAG API. Add loading, cited answer, and error states using the API’s actual request and response format. The deployed frontend must use a reachable HTTPS API origin and CORS settings that allow its production domain.

## Run and deploy

- `npm run dev` starts the local development server.
- `npm run typecheck` checks TypeScript.
- `npm run build` creates the static site in `out/`.
- Deploy the contents of `out/` to the selected static hosting provider.

## Current implementation boundary

The page, topic summaries, scrolling project sections, theme button, Mumbai clock, and demo chat are in this frontend pass. The first scroll reveals Hybrid RAG, followed by plealine, Image Privacy Shield, Skill Connect, Mumbai Green Pulse, profile, experience, a technical Skills section, and an Ask prompt. A topic summary can jump to its detailed section. Live RAG retrieval, production API configuration, and deployment credentials are not included yet.

The portfolio copy and project data live in `app/portfolio-data.ts`. `app/PortfolioStory.tsx` renders the scrolling sections, and `app/page.tsx` owns the interactive landing field, dock, themes, and dialogs.

The detailed project sections now include verified technology labels and links to the repositories. Skill Connect's local implementation was unavailable for verification, so its section links to the repository without claiming a specific stack. A centered bottom dock provides section navigation; the final section links to Atharva's email, LinkedIn, and GitHub.

Phone layouts use a single-column project flow, smaller headings, a centered bottom dock, and an Ask panel sized to the visible screen. All five project topics remain available on the mobile landing page. The dock links to the main sections, with the five projects in a compact project chooser.

## Frontend polish pass

- Added three more interactive landing topics. Their summaries link into the relevant detailed case study or experience section.
- Made Hybrid RAG and plealine the featured case studies, with a compact retrieval flow and clearer ownership and collaboration details. The three supporting projects now reveal their tech stack and implementation notes on demand.
- Replaced the large scroll entrance with a small reveal, added focus transfer after “Dive deeper,” and improved dock navigation.
- Added verified internship dates and outcomes from the current résumé, tied skills to project work, and added basic social metadata.
- Checked the static build at desktop and iPhone SE widths; the phone pass moved project topics clear of Ask and moved Mumbai time above the dock.

The Ask preview and live RAG integration stay in the final phase. A real cited-answer example, measured retrieval results, and a share image still need verified material. A public résumé link is pending a version that does not expose contact identifiers.

## Landing and visual cleanup

- Removed the landing page’s featured-work link. The floating topics and dock remain the paths into detailed sections.
- Matched the three newer topics to the other bubbles, including their normal label size and “Dive deeper” action.
- Removed decorative horizontal rules from the scrolling story and replaced text-based control symbols with SVG icons for consistent rendering on iOS.
- Kept the dock icon only, moved Ask into the landing field, and added short section accents to restore visual rhythm without full-width dividers.
- Staggered the open-chat bubbles close to the wider panel, while keeping the phone layout clear around the chat.
- Removed the visible landing headline, centered Ask, and added an icon-only pause control at the lower-right edge of the landing field.
- Returned the landing topics to staggered positions around Ask, filling the middle of the canvas and allowing small overlaps while keeping a separate phone arrangement.
- The header rotates complete statements about building AI products, managing context windows, connecting tools with MCP, engineering prompts, testing end to end, and shipping production features. Every floating topic opens a summary and links to a relevant deeper section.
- Dock icons show a short label only while that icon is hovered or keyboard focused. Two landing topics moved away from the lower-right cluster to balance the field without making it symmetrical.

## Current landing variation

- Trying one alternate loose-cluster layout: Hybrid RAG and plealine sit across the upper field, Ask stays central, and the supporting projects and practice topics form uneven groups below. This is the current candidate for review, not an additional page.
- The dock slides below the screen while scrolling down through the story and returns on upward scrolling or near the top. The motion control sits at the lower-right edge of the landing field, away from the central Ask launcher.
- The header now rotates a compact boxed statement. Its wording covers AI products, context window management, MCP connections, prompt engineering, end-to-end testing, and production features from the résumé and user-provided experience.
- The About and Skills copy, three new floating topics, Ask preview answers, and social metadata now present engineering practices alongside RAG. The résumé file is outside this wording pass.
- Added an interactive “Open to work” topic that points to Connect and states interest in Software Engineer and Product Manager roles. It remains visible in the mobile landing field.
- Removed the dock’s scroll distance threshold so downward movement hides it immediately; upward movement reveals it with a shorter transition.

## RAG integration — 31 December 2026

- The landing composer and conversation panel currently use 25 curated answers in `app/portfolio-answers.ts`, with five phrasings for each answer, word-order-independent matching, and a polite fallback. They do not call the staged `/api/ask` route yet.
- `rag/atharva-portfolio-profile.md` is the approved public knowledge source drafted from the latest accessible résumé, local project repositories, and portfolio facts. It intentionally excludes private contact details and account identifiers.
- The proxy always scopes retrieval to that single source filename. Each visitor receives a separate conversation session; RAG service credentials remain on the server.
- A Next.js server deployment replaces static export. Production queries remain disabled until `RAG_PUBLIC_ENABLED=true` and an edge rate limit is configured.
- Remaining setup: apply `rag/portfolio-mode.patch` in the RAG repository, copy the source into its `data/raw/`, create a non-admin portfolio account, and configure the three server environment variables. The patch changes the current generic greeting and identity fast path only for portfolio requests.
- The iCloud Codex folder could not be read fully in this workspace. The profile source includes the résumé path the user supplied and accessible local projects; it should be reconciled with any additional project material the user provides.

## Curated Ask phase — 31 December 2026

- The visible chat now answers locally from 25 profile answers, each with five alternate questions. Word order can vary. Unmatched questions receive a polite explanation of the topics currently covered.
- The prepared RAG profile, patch, and API route remain in place for later integration; none is used by the visible chat in this phase.
- Added 25 deeper project answers, five per featured project, with five alternate questions each. General project questions return the existing short overview; requests for an in-depth overview return a fuller answer. The Skill Connect answers stay within the documented concept because its local implementation was unavailable for verification.
- Added 12 answers and 96 natural-language phrasings across the landing-page bubbles and existing profile answers. Matching accepts lowercase text and missing punctuation, including “who are you” without a question mark. The visible assistant no longer mentions the staged connection.
- Temporarily disabled the landing-page chat card and all Ask entry points without removing their code. The bubble layout measures an invisible center reserve so the center remains empty. The RAG files and route remain inactive.
- The reserved center now contains a theme-aware SVG sphere. Its face follows pointer movement and briefly smiles when clicked or tapped; the bubble layout still measures the reserve rather than the moving face.
- Enlarged the sphere and reserved area, shifted the mobile bubble positions away from it, and added a separate blink phase before the click smile.
