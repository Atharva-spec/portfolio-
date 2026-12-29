# Atharva Sharma Portfolio

## Product direction

Build a minimal, deployable portfolio around the standalone floating-topic concept. The landing page keeps the interactive topic field, but replaces the question-mark artwork with a clickable Ask card based on the linked chat reference. Clicking the card or Ask topic opens a working chat interface.

The first frontend pass includes sample portfolio answers. It clearly marks them as demo responses. The real Hybrid RAG API will be connected after the frontend interaction is settled.

## Stack

- Next.js 16.5.3 with the App Router
- React 19.3.1 and TypeScript 5.9
- Static export enabled for deployment to a static host
- CSS Modules are unnecessary for this one-page interface, so the app uses one global stylesheet and no UI dependency

## Landing page

- Minimal dark/light/red theme options, cycling through white and black, red and black, and black and white
- Floating labels for profile, projects, education, internship, retrieval, and collaboration that keep moving until the visitor pauses motion
- Hybrid RAG and plealine shown as prominent project topics, followed by Image Privacy Shield and Skill Connect
- A collapsed Ask launcher in the center. The chat window stays closed until a visitor clicks the launcher or Ask control.
- An open chat window modeled on the linked X video, with a close control, assistant identity, conversation bubbles, and a working message composer
- Moving perspective typography behind the open chat, using Atharva’s portfolio copy and the selected color theme
- Larger floating labels spread across the landing page to fill the viewport
- Field guide dialog and an index that lists every topic
- Motion pause control and reduced-motion support
- Responsive layout for desktop and phone

## Chat interaction

The chat accepts questions and shows a labeled sample response for portfolio topics such as Hybrid RAG, plealine, projects, tech stack, and internship experience. Unknown questions get a clear notice that this is demo mode. No request is sent to an API in this pass.

The Back button, Escape key, and a click outside the chat return to the landing page.

## Later RAG connection

After the frontend is reviewed, point the Ask form at the existing Hybrid RAG API. Add loading, cited answer, and error states using the API’s actual request and response format. The deployed frontend must use a reachable HTTPS API origin and CORS settings that allow its production domain.

## Run and deploy

- `npm run dev` starts the local development server.
- `npm run typecheck` checks TypeScript.
- `npm run build` creates the static site in `out/`.
- Deploy the contents of `out/` to the selected static hosting provider.

## Current implementation boundary

The page, topic dialog, project index, theme switch, motion controls, and demo chat are in this frontend pass. Live RAG retrieval, production API configuration, and deployment credentials are not included yet.
