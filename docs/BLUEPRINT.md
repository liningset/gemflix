<p><img src="../src/assets/gemflix-logo.svg" alt="Gemflix" style="width:50vw"></p>

2026/11/22

## The vision

a Netflix-inspired SPA frontend powered by Supabase auth, with added feature of movie searches using Gemini AI<br>
hence the name **Gemflix** (**Netflix**+**Gemini**)

the initial intended scope of this project is limited to a three page user flow, where a user is met with a login-<br>
signup screen at first, then is routed to the browse page where they can view and browse among a variety of movies<br>
and tv shows, there's also a third page which is called "gemini search"; the user can ideally describe a movie or show<br>
in natural language and retrieve multiple categories of franchises in as a result

## Personal goal from developing this project

my current immediate goal from this project is to get familiar with two things:

- Coding in **Typescript** which also could mean adopting type-safety mindset
- Implementing a full ecosystem and learning the relationships between various
  libraries including but not limited to: **Tanstack Query**, **Redux Toolkit**,
  **Zod**, **React Hook Form**, etc...

## Implementation initial take

### features

- login/signup
- homepage trailer
- category of movies
- gemini-powered movie search

### pages

- home (/) : redirect to /auth or /browse depeneding on signed-out/signed-in
- browsepage (/browse): show if signed in
  - header
  - movie trailer
  - trending movies carousels in categories like (now watching, popular, classic etc..)
  - footer
- searchpage (/search): search using gemini
  - header
  - search bar
  - results carousels returned in categories
  - footer
- authpage(/auth/(signup|login)):
  - show either login form or signup form
  - authenticate using supabase

### tech stack

- react
- typescript
- redux-toolkit
- zod (for form validation)
- tailwind-merge & clsx
- tanstack query (for server state data)
- supabase auth (for backend)

### folder structure starting point

```
/src
|
--- /components
--- /features
|       |
|       --- <X>
|               |
|               --- components/
|               --- hooks/
|               --- types.ts
|
--- /libs
|    |
|    --- supabase.ts
|    --- gemini.ts
|    --- queryClient.ts
|    --- utils.ts
|
|
--- layouts/
|       |
|       --- MainLayout.tsx
|       --- AuthLayout.tsx
|
--- AppLayout.tsx
--- index.tsx
--- index.css
--- .env (secret keys and base urls)
```
