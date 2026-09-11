This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Resume

The portfolio hosts the English and Portuguese resume PDFs from `public/resume/`. To compile and publish both versions locally with the containerized LaTeX toolchain, run:

```bash
npm run resume:build
```

Docker is the only LaTeX runtime dependency on the host. The `.tex` sources stay locally under `resume/`, are Git-ignored because this repository is public, and are not served by the Next.js application.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
