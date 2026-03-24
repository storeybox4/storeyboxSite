import Image from "next/image";

export function HowIntroPhoto() {
  return (
    <div className="how-intro-photo">
      <div
        className="how-intro-photo-stack"
        aria-label="Photo with playful illustration revealed on hover"
        tabIndex={0}
      >
        <Image
          src="/assets/how-conversation.png"
          alt="Person smiling while holding a microphone in a warm outdoor setting"
          width={1024}
          height={768}
          sizes="(max-width: 900px) 100vw, min(520px, 48vw)"
          className="how-intro-photo-img how-intro-photo-img-base"
        />
        <div className="how-intro-photo-hover-layer" aria-hidden="true">
          <Image
            src="/assets/how-conversation-doodles-overlay.png"
            alt=""
            width={1024}
            height={768}
            sizes="(max-width: 900px) 100vw, min(520px, 48vw)"
            className="how-intro-photo-img"
          />
        </div>
      </div>
    </div>
  );
}
