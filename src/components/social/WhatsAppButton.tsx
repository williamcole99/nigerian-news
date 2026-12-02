import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { LINKS } from "@/config/site";

type Props = {
  label?: string;
  size?: "sm" | "md" | "lg";
  withIcon?: boolean;
  // Name recorded by analytics when the button is clicked.
  trackingName: string;
  className?: string;
};

// The green "join the WhatsApp community" call to action.
export default function WhatsAppButton({ label = "Join on WhatsApp", size = "md", withIcon = false, trackingName, className }: Props) {
  return (
    <Button href={LINKS.whatsapp} variant="whatsapp" size={size} className={className} data-ph-capture-attribute-name={trackingName}>
      {withIcon && <WhatsAppIcon />}
      {label}
    </Button>
  );
}
