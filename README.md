# 2027: One World, One Future

A New Year celebration of dreams, people, technology and humanity, by Surya Yadav.
Live: https://one-world-2027.vercel.app

React, TypeScript, Vite, React Router, Tailwind CSS, Framer Motion, Three.js and Canvas.

```
npm install
npm run dev       # local development
npm run build     # type-check and build to dist/
npm run preview   # serve the build
```

- `src/lib/routes.ts` lists the pages, their titles and descriptions. `src/main.tsx` maps them to components.
- `src/data/` holds most of the words: stories, professions, technologies, and wishes in English, Hindi and Hinglish.
- `src/components/Creator.tsx` is the creator profile and footer.
- `src/lib/state.ts` holds the theme and goals, saved in `localStorage`.

## Hosting

Any static host works, but it must serve `index.html` for every address so that links such as `/wishes` open directly.
`public/_redirects` (Netlify, Cloudflare Pages) and `vercel.json` (Vercel) already do this.
