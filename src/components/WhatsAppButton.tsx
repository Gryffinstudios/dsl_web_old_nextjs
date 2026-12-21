import { Icon } from "@/components/Icon";
import { company } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener"
      className="fixed right-4 bottom-4 z-30 grid size-13 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105 md:right-6 md:bottom-6"
      aria-label="Chat with us on WhatsApp"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}
