import Image from "next/image";
import type { ClientLogo } from "@/content/testimonials";

export function ClientLogoBadge({ logo }: { logo: ClientLogo }) {
  return (
    <span className="client-logo-badge">
      <span className="client-logo-badge__disc">
        <Image
          src={logo.src}
          alt={`Logo ${logo.name}`}
          width={logo.width}
          height={logo.height}
          sizes="(max-width: 767px) 46vw, 13rem"
          quality={90}
          className="client-logo-badge__logo"
        />
      </span>
    </span>
  );
}
