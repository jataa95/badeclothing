import { links } from "@/content/site";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFab() {
  return (
    <a className="fab" href={links.whatsapp("Hi Bade Clothing, I have a question.")} target="_blank" rel="noopener noreferrer" aria-label="Chat with Bade Clothing on WhatsApp">
      <WhatsAppIcon />
    </a>
  );
}
