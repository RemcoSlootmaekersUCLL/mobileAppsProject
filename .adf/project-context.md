# Project Context

## Business Context

AnoTalks aims to lower the barrier to seeking psychological help by offering people in Flanders—especially young people—a more approachable way to start a conversation with a registered psychologist. The project emphasizes anonymous initial contact. Its README identifies privacy and GDPR as project concerns; compliance status is not established by the available documentation.

## Functional Context

The intended experience lets a visitor use an automatically generated anonymous nickname, choose a topic they are struggling with, and begin a conversation with a psychologist. Planned capabilities include psychologist verification and login, availability or queuing, and chat.

The current app includes a home screen with nickname and topic selection, an offline-aware conversation button, crisis-help information, an About page, and a login screen. The conversation flow and authentication are not yet implemented.

## Technical Context

- React Native with Expo and Expo Router; TypeScript is configured in strict mode.
- Expo web support is configured with Metro and static output.
- Supabase JS is a project dependency, but the available authentication service is still a placeholder; no backend schema or working Supabase integration is documented.
- Zustand is included for state management.
- Code is organized around Expo Router routes in `app/` and reusable components, hooks, services, state, and types in `src/`. The `@/*` TypeScript alias maps to `src/*`.
- Cypress is configured for end-to-end testing against `http://localhost:8081`. Storybook scripts and dependencies are present.
- Common scripts include `npm start`, `npm run web`, `npm run cypress:open`, `npm run cypress:run`, and `npm run vercel-build`.
- The README is the primary project overview and roadmap. It describes the intended product and planned work; treat it as project intent rather than proof that planned features are complete.
