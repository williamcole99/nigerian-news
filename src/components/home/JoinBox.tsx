import SocialLinks from "@/components/social/SocialLinks";
import WhatsAppButton from "@/components/social/WhatsAppButton";
import s from "./JoinBox.module.css";

// The grey "join the movement" box inside the home page story. Its id is the target of the "Join" links.
export default function JoinBox({ id = "join" }: { id?: string }) {
  return (
    <aside className={s.box} id={id}>
      <h2>Join the movement on WhatsApp</h2>
      <p className={s.sub}>Rally dates, new videos and reminders, straight to your phone.</p>
      <WhatsAppButton size="lg" withIcon label="Join the WhatsApp community" trackingName="whatsapp_inline" className={s.cta} />
      <SocialLinks label="Or follow" className={s.follow} />
    </aside>
  );
}
