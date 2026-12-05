import type { Metadata } from "next";
import ArticlesSection from "@/components/articles/ArticlesSection";
import Countdown from "@/components/home/Countdown";
import HeroVideo from "@/components/home/HeroVideo";
import JoinBox from "@/components/home/JoinBox";
import QuoteCarousel from "@/components/home/QuoteCarousel";
import SignupForm from "@/components/home/SignupForm";
import Byline from "@/components/ui/Byline";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import PullQuote from "@/components/ui/PullQuote";
import { SITE } from "@/config/site";
import { IN_HIS_WORDS } from "@/content/home";
import s from "./atiku.module.css";

const TITLE = "Still in, and here to win";
const SHARE_TEXT = "“I am stepping down for no one.” Join the movement on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/articles/atiku" },
  openGraph: {
    type: "article",
    url: "/articles/atiku",
    siteName: SITE.name,
    title: TITLE,
    description: SHARE_TEXT,
    images: [{ url: "/poster.jpg", width: 720, height: 1280, alt: "Atiku Abubakar campaign poster" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SHARE_TEXT, images: ["/poster.jpg"] },
};

export default function AtikuPage() {
  return (
    <>
      <noscript>
        <p className="noscript">Enable JavaScript for the countdown and quick sign-up, or tap “Join on WhatsApp” to start now.</p>
      </noscript>

      <article>
        <PageHeader
          title={TITLE}
          dek="The headlines said he was quitting. Atiku Abubakar says Nigerians will have their choice on 16 January 2027."
        >
          <Byline
            name="Atiku 2027"
            meta={
              <>
                <time dateTime="2026-12-01">1 December 2026</time> · 1 min read
              </>
            }
          />
        </PageHeader>

        <HeroVideo
          src="/hero2.mp4"
          poster="/poster.jpg"
          label="Atiku Abubakar answering the rumours that he is stepping down"
          caption="Atiku Abubakar answers the rumours."
        />

        <Prose className={s.story}>
          <p>For weeks, stories claimed the ADC candidate was about to step aside. On 22 November he answered them himself.</p>

          <PullQuote cite="Atiku Abubakar, 22 November 2026">
            “I do not need anyone to step down for me, and I am stepping down for no one.”
          </PullQuote>

          <p>
            His ask to supporters is simple: keep your PVC ready and organise from ward to ward. The fastest way to stay in the loop is the
            campaign&apos;s WhatsApp community.
          </p>

          <JoinBox />

          <Countdown target="2027-01-16T08:30:00+01:00" label="Countdown to election day, 16 January 2027">
            <b>Election day, 16 January 2027.</b>
            <br />
            Is your PVC ready?
          </Countdown>
        </Prose>
      </article>

      <QuoteCarousel id="words" title="In his words" items={IN_HIS_WORDS} />

      <SignupForm />

      <ArticlesSection />
    </>
  );
}
