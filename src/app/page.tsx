"use client";

import {
  FormEvent,
  PointerEvent as ReactPointerEvent,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { WRAPPED_YEAR } from "./wrapped/breads";
import styles from "./page.module.css";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "How Many Breads Do You Know?",
  description:
    "A chaotic bread-counting web app with a giant number input, the word 'ok,' and a dodgy contact button.",
  url: "https://howmanybreadsdoyouknow.com/",
  applicationCategory: "Game",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript.",
  inLanguage: "en",
  author: {
    "@type": "Organization",
    name: "How Many Breads Do You Know?",
  },
  publisher: {
    "@type": "Organization",
    name: "How Many Breads Do You Know?",
  },
  isAccessibleForFree: true,
};

const breadBackground = [
  { x: "8%", y: "16%", size: "3.5rem", delay: "0s", emoji: "🍞" },
  { x: "17%", y: "64%", size: "4.5rem", delay: "0.8s", emoji: "🥖" },
  { x: "25%", y: "32%", size: "2.7rem", delay: "1.2s", emoji: "🍞" },
  { x: "33%", y: "72%", size: "4rem", delay: "1.7s", emoji: "🥐" },
  { x: "42%", y: "18%", size: "5rem", delay: "0.5s", emoji: "🍞" },
  { x: "52%", y: "58%", size: "3.7rem", delay: "2.2s", emoji: "🥖" },
  { x: "60%", y: "26%", size: "4.4rem", delay: "0.2s", emoji: "🍞" },
  { x: "72%", y: "71%", size: "2.8rem", delay: "1.4s", emoji: "🥐" },
  { x: "82%", y: "23%", size: "5.1rem", delay: "2.6s", emoji: "🍞" },
  { x: "90%", y: "66%", size: "3.9rem", delay: "1.1s", emoji: "🥖" },
  { x: "12%", y: "82%", size: "3rem", delay: "2.9s", emoji: "🍞" },
  { x: "68%", y: "88%", size: "3.3rem", delay: "1.9s", emoji: "🥐" },
  { x: "48%", y: "86%", size: "4.2rem", delay: "3.3s", emoji: "🍞" },
  { x: "78%", y: "46%", size: "2.6rem", delay: "2.5s", emoji: "🥖" },
];

export default function Home() {
  const [breadCount, setBreadCount] = useState("");
  const [result, setResult] = useState("");
  const [submissions, setSubmissions] = useState(0);
  const [submittedCount, setSubmittedCount] = useState("");
  const [contactOffset, setContactOffset] = useState({ x: 0, y: 0 });
  const [isContactAwake, setIsContactAwake] = useState(false);
  const [isMouseHeld, setIsMouseHeld] = useState(false);
  const [fingerPosition, setFingerPosition] = useState({ x: 0, y: 0 });
  const pageRef = useRef<HTMLElement | null>(null);
  const contactHomeRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("ok");
    setSubmissions((current) => current + 1);
    setSubmittedCount(breadCount);
  };

  // The button rests below the panel and moves as an offset from that spot.
  const moveContactAway = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (!pageRef.current || !contactHomeRef.current) return;

    const page = pageRef.current.getBoundingClientRect();
    const home = contactHomeRef.current.getBoundingClientRect();
    const homeX = home.left + home.width / 2;
    const homeY = home.top + home.height / 2;
    const deltaX = homeX + contactOffset.x - event.clientX;
    const deltaY = homeY + contactOffset.y - event.clientY;

    if (Math.hypot(deltaX, deltaY) > 170) return;

    const angle = Math.atan2(deltaY, deltaX);
    const force = 26 + Math.random() * 52;

    // Run away from the pointer, or dart back past it when against an edge.
    const dodge = (from: number, shift: number, min: number, max: number) => {
      const target = from + shift;
      const escaped =
        target < min || target > max
          ? from - Math.sign(shift) * (180 + force)
          : target;
      return clamp(escaped, min, max);
    };

    const marginX = home.width / 2 + 8;
    const marginY = home.height / 2 + 8;

    setContactOffset({
      x: dodge(
        contactOffset.x,
        Math.cos(angle) * force,
        page.left + marginX - homeX,
        page.right - marginX - homeX,
      ),
      y: dodge(
        contactOffset.y,
        Math.sin(angle) * force,
        page.top + marginY - homeY,
        page.bottom - marginY - homeY,
      ),
    });
  };

  const wakeContact = (event: ReactPointerEvent<HTMLElement>) => {
    if (isContactAwake || event.pointerType !== "mouse") return;
    setIsContactAwake(true);
    moveContactAway(event);
  };

  const handleContactPointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    setIsMouseHeld(true);
    setFingerPosition({ x: event.clientX, y: event.clientY });
  };

  const handleContactPointerMove = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (!isMouseHeld) return;
    setFingerPosition({ x: event.clientX, y: event.clientY });
  };

  const releaseMouse = () => setIsMouseHeld(false);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main
        ref={pageRef}
        className={styles.page}
        onPointerMove={isContactAwake ? moveContactAway : undefined}
      >
        <div className={styles.breadBackdrop} aria-hidden="true">
          {breadBackground.map((bread, index) => (
            <span
              key={`${bread.emoji}-${index}`}
              className={styles.breadPiece}
              style={
                {
                  left: bread.x,
                  top: bread.y,
                  fontSize: bread.size,
                  animationDelay: bread.delay,
                } as React.CSSProperties
              }
            >
              {bread.emoji}
            </span>
          ))}
        </div>

        <span className={`${styles.orb} ${styles.orbOne}`} aria-hidden="true" />
        <span className={`${styles.orb} ${styles.orbTwo}`} aria-hidden="true" />
        <span
          className={`${styles.orb} ${styles.orbThree}`}
          aria-hidden="true"
        />
        <span
          className={`${styles.orb} ${styles.orbFour}`}
          aria-hidden="true"
        />

        <section className={styles.panel}>
          <h1>How many breads do you know?</h1>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label} htmlFor="breadCount">
              Enter your bread count and press for the answer
            </label>
            <input
              id="breadCount"
              className={styles.input}
              type="number"
              inputMode="numeric"
              value={breadCount}
              onChange={(event) => setBreadCount(event.target.value)}
              placeholder="42"
              aria-label="How many breads do you know"
            />
            <button type="submit" className={styles.submitButton}>
              Submit your answer
            </button>
          </form>

          <div className={styles.responseBox} aria-live="polite">
            {result ? (
              // A new key replays the fade, so repeat answers visibly land.
              <span key={submissions} className={styles.response}>
                {result}
              </span>
            ) : (
              <span className={styles.responsePlaceholder}>
                awaiting a daring total
              </span>
            )}
          </div>

          {result && (
            <Link
              className={styles.wrappedLink}
              href={{
                pathname: "/wrapped",
                query: submittedCount ? { breads: submittedCount } : {},
              }}
            >
              See your {WRAPPED_YEAR} Wrapped
            </Link>
          )}
        </section>

        <div ref={contactHomeRef} className={styles.contactHome}>
          <button
            type="button"
            className={styles.contactButton}
            aria-label="Contact us for questions"
            style={{ translate: `${contactOffset.x}px ${contactOffset.y}px` }}
            onPointerEnter={wakeContact}
            onPointerDown={handleContactPointerDown}
            onPointerMove={handleContactPointerMove}
            onPointerUp={releaseMouse}
            onPointerLeave={releaseMouse}
            onPointerCancel={releaseMouse}
          >
            Contact us for questions
          </button>
        </div>

        {isMouseHeld && (
          <div
            className={styles.middleFinger}
            style={{ left: fingerPosition.x, top: fingerPosition.y }}
            aria-hidden="true"
          >
            🖕
          </div>
        )}
      </main>
    </>
  );
}
