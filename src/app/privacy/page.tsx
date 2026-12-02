import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import { SITE } from "@/config/site";
import s from "./privacy.module.css";

const TITLE = "Privacy";
const DESCRIPTION = "What Nigerian News collects, why, and how to get in touch.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", url: "/privacy", siteName: SITE.name, title: TITLE, description: DESCRIPTION },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title={TITLE} dek="A short version, because it is a short list." size="wide" />

      <Prose>
        <p>Nigerian News is a news site. We keep data collection to a minimum.</p>
        <p>
          We count page views and clicks with PostHog, so we know which stories people read. That data is anonymous and is not used for
          advertising profiles.
        </p>
        <p>
          If you leave your details on the <Link href="/contact" className={s.link}>contact form</Link>, we store your name, phone number and state so we can
          send you updates. We do not sell them.
        </p>
        <p>Questions about any of this? Use the contact form and we will answer.</p>
        <p>Updated 2 December 2026.</p>
      </Prose>
    </>
  );
}
