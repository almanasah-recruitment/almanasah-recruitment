import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function WhatsAppLink(props: Props) {
  return <a target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" {...props} />;
}
