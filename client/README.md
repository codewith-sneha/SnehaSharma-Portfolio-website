# Sneha Sharma, portfolio

A React, Vite and Tailwind CSS site. It has an interactive skills graph, three featured projects, experience, skills, education and research.

## Run it

```bash
cd client
npm install
npm run dev      # local site
npm run build    # production build, output in client/dist
```

## Edit the content

Every word on the site lives in `client/src/data/content.js`. Change the text there; no component edits are needed.

- **Resume button:** add your PDF to `client/public`, then set `resumeUrl` in `content.js` (for example `'/Sneha_Sharma_Resume.pdf'`). The Resume buttons stay hidden until it is set.
- **Project screenshots:** add `gptify.png`, `shopingo.png` or `ai-learning-assistant.png` to `client/src/assets/projects`. The file name must match the project `id` in `content.js`. Until a screenshot exists, the card shows a clean placeholder frame.
- **Skills graph:** the `graph` block in `content.js` holds the points and which ones light up together.

## Accessibility and performance

- The graph works with mouse, touch and keyboard, and the same skills are listed as plain text.
- The cursor ring, card tilt and fade-ins switch off for visitors who prefer reduced motion and on touch screens.
- Social sharing image: `client/public/og.png`.
