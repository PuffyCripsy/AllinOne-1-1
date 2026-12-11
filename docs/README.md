# PuffyCrispy’s portfolio

A mobile-first portfolio with a GitHub repository gallery, a saved theme preference, and a contact-form validation demo. The introduction is editable in `index.html` and the profile image is in `images/`.

## Technology

- Semantic HTML with keyboard-accessible controls and labeled form fields
- Vanilla CSS with variables, Flexbox navigation, and Grid project cards
- Vanilla JavaScript with Fetch, IntersectionObserver, and localStorage

## Run locally

Open this directory in VS Code, open `index.html` with Live Server, and test in current Chrome. The public GitHub API works without a token and represents loading, success, error, and empty responses.

## Interaction settings
 
- Use **한국어** or **English** in the navigation to switch languages. The site remembers your choice. Existing public repositories have short bilingual summaries in `js/project-descriptions.js`. New repositories display their GitHub description until a summary is added.

- Navigation background changes at 60px. Back to top appears at 300px.
- Reveal animations use an IntersectionObserver threshold of 0.2.
- The contact form validates inputs in the browser. It sends no messages.

## GitHub Pages

[Open the deployed portfolio](https://puffycripsy.github.io/AllinOne-1-1/). GitHub Pages publishes from the `/docs` directory on the `main` branch.

## Screenshots

- [Desktop](screenshots/desktop.png)
- [Mobile](screenshots/mobile.png)
- [Dark mode](screenshots/dark.png)
