import { FacebookIcon, InstagramIcon, TikTokIcon, XIcon } from "@/components/ui/icons";
import { LINKS } from "@/config/site";
import s from "./SocialLinks.module.css";

const SOCIALS = [
  { href: LINKS.facebook, label: "Facebook", Icon: FacebookIcon, track: "social_facebook" },
  { href: LINKS.instagram, label: "Instagram", Icon: InstagramIcon, track: "social_instagram" },
  { href: LINKS.x, label: "X", Icon: XIcon, track: "social_x" },
  { href: LINKS.tiktok, label: "TikTok", Icon: TikTokIcon, track: "social_tiktok" },
];

// Round icon links to the social accounts, with an optional label in front.
export default function SocialLinks({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`${s.row} ${className}`}>
      {label && <span className={s.label}>{label}</span>}
      {SOCIALS.map(({ href, label: name, Icon, track }) => (
        <a key={name} className={s.icon} href={href} target="_blank" rel="noopener" aria-label={name} data-ph-capture-attribute-name={track}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
