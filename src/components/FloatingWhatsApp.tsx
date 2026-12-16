import { ChatIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/Links";

export function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      origen="flotante"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 inline-flex size-14 items-center justify-center rounded-full bg-button text-white shadow-[0_4px_16px_color-mix(in_srgb,var(--color-petroleum)_28%,transparent)] hover:bg-button-hover md:hidden"
    >
      <ChatIcon className="size-7" />
      <span className="sr-only">Escribinos por WhatsApp</span>
    </WhatsAppLink>
  );
}
