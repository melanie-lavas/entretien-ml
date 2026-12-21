import { Facebook, Instagram, MapPin } from "lucide-react";
import { BUSINESS_LINKS } from "@/lib/business-links";

export function BusinessSocialLinks() {
  return (
    <nav aria-label="Profils officiels M.L Excellence" className="flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-border px-4 py-6 text-sm text-primary">
      {[
        { label: "Google · Avis et horaires", href: BUSINESS_LINKS.google, icon: MapPin },
        { label: "Facebook", href: BUSINESS_LINKS.facebook, icon: Facebook },
        { label: "Instagram", href: BUSINESS_LINKS.instagram, icon: Instagram },
      ].map(({ label, href, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:underline">
          <Icon className="h-4 w-4" aria-hidden="true" />{label}
        </a>
      ))}
    </nav>
  );
}