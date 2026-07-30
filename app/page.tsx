import Link from "next/link";

export default function Home() {
  return (
    <main className="stealth">
      <header className="stealth-header">
        <span className="stealth-wordmark">storeybox</span>
        <div className="stealth-products">
          <Link href="/booth" className="stealth-product stealth-product-link">
            booth
          </Link>
          <span className="stealth-product">home</span>
          <span className="stealth-product">circles</span>
        </div>
      </header>

      <div className="stealth-inner">
        <h1 className="stealth-headline">
          infrastructure to preserve
          <br />
          human memory
        </h1>
        <p className="stealth-statement">
          we believe every life contains history worth preserving.
          <br />
          we&apos;re building a living archive to hold it.
        </p>
      </div>
    </main>
  );
}
