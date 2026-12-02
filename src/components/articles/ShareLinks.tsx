import { absoluteUrl } from "@/config/site";
import s from "./ShareLinks.module.css";

// "Share: WhatsApp X" links for a page, with its title and full address filled in.
export default function ShareLinks({ title, path }: { title: string; path: string }) {
  const url = absoluteUrl(path);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, track: "share_whatsapp" },
    { label: "X", href: `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, track: "share_x" },
  ];

  return (
    <div className={s.share}>
      <b>Share</b>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener" data-ph-capture-attribute-name={l.track}>
          {l.label}
        </a>
      ))}
    </div>
  );
}
