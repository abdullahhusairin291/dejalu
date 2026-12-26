import { ButtonLink } from "@/components/ui/ButtonLink";
import { contact, ui } from "@/data/data";

type Props = { variant: "terang" | "marun"; className?: string };

export function WhatsAppButton({ variant, className }: Props) {
  if (!contact.whatsapp) return null;

  return (
    <ButtonLink href={`https://wa.me/${contact.whatsapp}`} variant={variant} className={className}>
      {ui.whatsappButton}
    </ButtonLink>
  );
}
