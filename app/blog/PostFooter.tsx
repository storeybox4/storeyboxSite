import { Wordmark } from "../Wordmark";

export function PostFooter() {
  return (
    <footer>
      <div className="footer-left">
        <div className="footer-logo">
          <Wordmark className="footer-wordmark" />
        </div>
        <div className="footer-manifesto">
          <p className="footer-manifesto-lead">stories are disappearing.</p>
          <p>
            not because they aren&apos;t told,
            <br />
            but because they aren&apos;t held.
          </p>
          <p>
            the booth is a dedicated space.
            <br />
            for stories worth keeping.
          </p>
          <p className="footer-manifesto-sig">
            <a
              href="https://www.linkedin.com/in/gurul/"
              className="footer-sig-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              guru
            </a>{" "}
            and{" "}
            <a
              href="https://www.linkedin.com/in/andreasgabrieljohnson/"
              className="footer-sig-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              andreas
            </a>
          </p>
        </div>
      </div>
      <div className="footer-right-col">
        <div className="footer-right">
          <a
            href="https://www.instagram.com/storeybox.co/"
            target="_blank"
            rel="noopener noreferrer"
          >
            instagram
          </a>
          <a
            href="https://www.linkedin.com/company/storeybox"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin
          </a>
        </div>
        <p className="footer-plot">for the plot</p>
      </div>
    </footer>
  );
}
