import Image from "next/image";
import Link from "next/link";
import { boothUrl } from "../site";

export function PostNav() {
  return (
    <nav className="site-nav" aria-label="primary">
      <Link href="/" className="nav-logo">
        <Image
          src="/assets/g12.png"
          alt="storeybox"
          width={1024}
          height={1024}
          className="nav-logo-img"
          sizes="36px"
          priority
        />
      </Link>
      <div className="nav-links">
        <a href={`${boothUrl}/#how`}>how it works</a>
        <a href={`${boothUrl}/#keepsake`}>what you keep</a>
        <a href={`${boothUrl}/#locations`}>locations</a>
        <a href={`${boothUrl}/#journal`}>journal</a>
        <a href={`${boothUrl}/#waitlist`}>get access</a>
      </div>
      <a href={`${boothUrl}/#locations`} className="nav-cta">
        find a booth
      </a>
    </nav>
  );
}
