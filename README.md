# Atiku 2027 site

Next.js 16 (App Router), React 19, TypeScript, CSS Modules.

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the build
npm run lint
npm run typecheck
```

## Structure

```
src/
  app/                 routes: / , /articles , /articles/[slug] , 404, sitemap.xml, robots.txt
  components/
    layout/            Header, Footer, Logo, WhatsAppBar, Analytics (shared by every page)
    home/              HeroVideo, Countdown, QuoteCarousel, SignupForm, JoinBox
    articles/          ArticleCard, ArticleList, ArticlesSection, ArticleHeader, ArticleBody, ShareLinks
    social/            WhatsAppButton, SocialLinks
    ui/                Button, Container, PageHeader, SectionHeading, Byline, Prose, PullQuote, icons
  config/site.ts       site name, URL, links, menus, footer text
  content/             articles (one file each) and home page carousel content
  hooks/               useMediaState (video), useSecondClock (countdown)
  lib/                 article helpers, analytics, safe localStorage
  styles/globals.css   colours, fonts, reset
  types/               shared TypeScript types
public/                video, poster and article images
```

## Adding an article

1. Create `src/content/articles/my-article.ts` exporting an `Article` (see `src/types/article.ts`).
2. Add it to `ARTICLES` in `src/content/articles/index.ts`.

It gets its own page at `/articles/my-article`, appears in the lists and in the sitemap.

## Environment variables

See `.env.example`. Set them in Vercel for production:

- `NEXT_PUBLIC_SITE_URL`: public address of the site
- `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`: analytics (optional)

## Deploy

Push to the Git repository linked to Vercel, or run `vercel --prod`.
