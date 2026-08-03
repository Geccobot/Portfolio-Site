# Austin Nance Portfolio

A responsive, user-friendly maximalist portfolio built with React, TypeScript,
and Vite for static deployment to AWS.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

The production files will be generated inside the `dist` folder.

## Customize before submitting

1. Replace `public/images/profile-placeholder.svg` with your professional photo.
2. Replace the three placeholder project images inside `public/images`.
3. Update project links in `src/data/projects.ts`.
4. Add deployed project links using the optional `liveUrl` property.
5. Confirm that `public/Austin-Nance-Resume.pdf` is your latest résumé.
6. Run `npm run build` and test the site on desktop and mobile.

## AWS static hosting

Upload the contents of the generated `dist` folder to the S3 bucket. If using
CloudFront, set `index.html` as the default root object and invalidate the cache
after future deployments.
