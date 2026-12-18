import Link from "next/link";
import { LogoMark } from "@/components/icons";
import { SITE_NAME } from "@/config/site";

/** "Our" + gold "Temples" wordmark (.logo in globals.css); the mark is shown in the header only */
export function Logo({ href, withMark = false }: { href: string; withMark?: boolean }) {
  const wordmark = (
    <>
      Our<span>Temples</span>
    </>
  );
  return (
    <Link href={href} className="logo" aria-label={`${SITE_NAME} home`}>
      {withMark ? (
        <>
          <LogoMark />
          <span className="text-white">{wordmark}</span>
        </>
      ) : (
        wordmark
      )}
    </Link>
  );
}
