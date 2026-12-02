import type { Metadata } from "next";
import SignupForm from "@/components/home/SignupForm";
import { SITE } from "@/config/site";

const TITLE = "Contact";
const DESCRIPTION = "Leave your number and get the WhatsApp link and updates from your state.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url: "/contact", siteName: SITE.name, title: TITLE, description: DESCRIPTION },
};

export default function ContactPage() {
  return <SignupForm />;
}
