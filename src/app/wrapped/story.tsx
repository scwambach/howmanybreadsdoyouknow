"use client";

import Link from "next/link";
import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  type BreadCount,
  WRAPPED_YEAR,
  breadNoun,
  countRemark,
  formatBreads,
  personalityFor,
  topBreadsFor,
} from "./breads";
import styles from "./wrapped.module.css";

const HOLD_MS = 300;
const SLICE =
  "M14 42C2 35 4 9 29 8H71C96 9 98 35 86 42V85Q86 94 77 94H23Q14 94 14 85Z";

type SlideProps = { count: BreadCount };

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/** Nested bread slices, filling the slide from the middle out. */
function Slices({ colors }: { colors: string[] }) {
  return (
    <svg
      className={styles.slices}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {[2.6, 2.2, 1.8, 1.45, 1.12, 0.84].map((scale, index) => (
        <g
          key={scale}
          transform={`translate(50 50) scale(${scale * 0.62}) translate(-50 -51)`}
        >
          <path d={SLICE} fill={colors[index % colors.length]} style={order(index)} />
        </g>
      ))}
    </svg>
  );
}

function CountUp({ count }: SlideProps) {
  const animated = count !== null && Math.abs(count) < 1e12;
  const [shown, setShown] = useState<BreadCount>(animated ? 0 : count);

  useEffect(() => {
    if (!animated) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = still ? 1 : Math.min(Math.max(now - start, 0) / 1400, 1);
      const eased = 1 - (1 - t) ** 4;
      setShown(t === 1 ? count : Math.round(count * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [animated, count]);

  const final = formatBreads(count);
  return (
    <strong
      className={styles.count}
      style={{ "--chars": Math.max(final.length, 3) } as CSSProperties}
    >
      <span aria-hidden="true">{formatBreads(shown)}</span>
      <span className={styles.srOnly}>{final}</span>
    </strong>
  );
}

function Intro() {
  return (
    <>
      <svg className={styles.bag} viewBox="0 0 200 250" aria-hidden="true">
        <path d="M78 6 100 20 122 6 113 58H87Z" fill="#fff" opacity=".6" />
        <path
          d="M87 56C80 82 22 78 20 116V226Q20 244 38 244H162Q180 244 180 226V116C178 78 120 82 113 56Z"
          fill="#fff"
          opacity=".38"
        />
        <g transform="translate(26 88) scale(1.48)">
          <path d={SLICE} fill="#8a4316" />
          <path
            d={SLICE}
            fill="#ffe2a8"
            transform="translate(50 51) scale(.88) translate(-50 -51)"
          />
        </g>
        <path
          d="M87 56C80 82 22 78 20 116V226Q20 244 38 244H162Q180 244 180 226V116C178 78 120 82 113 56"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
        />
        <path
          d="M38 122V212M52 108V136M162 150V226"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity=".8"
        />
        <g className={styles.clip}>
          <path
            d="M68 40H132V74H108L104 64H96L92 74H68Z"
            fill="#1d3557"
            stroke="#1d3557"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <text x="100" y="59" textAnchor="middle">
            {WRAPPED_YEAR}
          </text>
        </g>
      </svg>
      <h1 className={styles.title}>Your bread, wrapped</h1>
      <p className={styles.body}>
        You gave us one number this year. We looked into it.
      </p>
    </>
  );
}

function Count({ count }: SlideProps) {
  return (
    <>
      <Slices colors={["#ff7b54", "#ffb703"]} />
      <h2 className={styles.countSlide}>
        <span>You know</span>
        <CountUp count={count} />
        <span>{breadNoun(count)}</span>
      </h2>
      <p className={styles.body}>{countRemark(count)}</p>
    </>
  );
}

function Replies() {
  return (
    <>
      <h2 className={styles.heading}>Our top replies to you</h2>
      <ol className={styles.replies}>
        {[1, 2, 3, 4, 5].map((rank) => (
          <li key={rank} style={order(rank)}>
            ok
          </li>
        ))}
      </ol>
      <p className={styles.body}>A strong year for ok.</p>
    </>
  );
}

function TopBreads({ count }: SlideProps) {
  const breads = topBreadsFor(count);
  const ranOut = breads.some((bread) => !bread.known);
  return (
    <>
      <h2 className={styles.heading}>Your top breads</h2>
      <ol className={styles.breads}>
        {breads.map((bread, index) => (
          <li
            key={bread.name}
            style={order(index + 1)}
            data-known={bread.known}
          >
            <span className={styles.rank}>{index + 1}</span>
            <span className={styles.emoji} aria-hidden="true">
              {bread.known ? bread.emoji : ""}
            </span>
            <span>{bread.known ? bread.name : "Unknown to you"}</span>
          </li>
        ))}
      </ol>
      <p className={styles.body}>
        {ranOut
          ? "We ran out of breads you know."
          : "You never told us which ones. We guessed."}
      </p>
    </>
  );
}

function Percentile({ count }: SlideProps) {
  return (
    <>
      <Slices colors={["#7eff9a", "#42d977"]} />
      <h2 className={styles.countSlide}>
        <span>You’re in the top</span>
        <strong
          className={styles.count}
          style={{ "--chars": 4 } as CSSProperties}
        >
          100%
        </strong>
      </h2>
      <p className={styles.body}>
        {count === null
          ? "of people who left it blank."
          : `of people who said ${formatBreads(count).toLowerCase()}.`}
      </p>
    </>
  );
}

function Contact() {
  const arena = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [caught, setCaught] = useState(false);

  const flee = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse" || !arena.current) return;
    const box = arena.current.getBoundingClientRect();
    const pointerX = ((event.clientX - box.left) / box.width) * 100;
    const pointerY = ((event.clientY - box.top) / box.height) * 100;
    setSpot({
      x: pointerX > 50 ? 36 : 64,
      y: pointerY > 50 ? 10 + Math.random() * 25 : 65 + Math.random() * 25,
    });
  };

  return (
    <>
      <h2 className={styles.heading}>You tried to contact us</h2>
      <div ref={arena} className={styles.arena}>
        <button
          type="button"
          className={styles.runaway}
          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          onPointerEnter={flee}
          onClick={() => setCaught(true)}
        >
          {caught ? "🖕" : "Contact us for questions"}
        </button>
      </div>
      <p className={styles.body}>
        The button saw you coming. It has asked us not to share its location.
      </p>
    </>
  );
}

function PersonalitySlide({ count }: SlideProps) {
  const { name, description } = personalityFor(count);
  return (
    <>
      <Slices colors={["#160b27", "#3a1d6e"]} />
      <h2 className={styles.personality}>
        <span>Your bread personality</span>
        <strong>{name}</strong>
      </h2>
      <p className={styles.body}>{description}</p>
    </>
  );
}

function Summary({ count }: SlideProps) {
  const [shareLabel, setShareLabel] = useState("Share");

  const share = async () => {
    const url = window.location.href;
    const text = `I know ${formatBreads(count).toLowerCase()} ${breadNoun(count)}. My bread personality is ${personalityFor(count).name}.`;
    try {
      if (navigator.share) {
        await navigator.share({ text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShareLabel("Copied");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareLabel("Couldn’t share");
    }
  };

  return (
    <>
      <div className={styles.facts}>
        <h2>Bread Facts</h2>
        <p>1 serving per year</p>
        <p className={styles.serving}>
          <span>Serving size</span>
          <span>{WRAPPED_YEAR}</span>
        </p>
        <dl>
          <div className={styles.factsBig}>
            <dt>Breads</dt>
            <dd>{formatBreads(count)}</dd>
          </div>
          <div>
            <dt>Top bread</dt>
            <dd>{topBreadsFor(count)[0].known ? "White" : "None"}</dd>
          </div>
          <div>
            <dt>Top reply</dt>
            <dd>ok</dd>
          </div>
          <div>
            <dt>Percentile</dt>
            <dd>Top 100%</dd>
          </div>
          <div>
            <dt>Questions answered</dt>
            <dd>0</dd>
          </div>
          <div>
            <dt>Personality</dt>
            <dd>{personalityFor(count).name}</dd>
          </div>
        </dl>
        <p className={styles.finePrint}>
          Contains wheat. Every figure except your number was made up.
        </p>
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={share} aria-live="polite">
          {shareLabel}
        </button>
        <Link href="/">Know more breads</Link>
      </div>
    </>
  );
}

const SLIDES = [
  { id: "intro", Slide: Intro },
  { id: "count", Slide: Count },
  { id: "replies", Slide: Replies },
  { id: "breads", Slide: TopBreads },
  { id: "percentile", Slide: Percentile },
  { id: "contact", Slide: Contact },
  { id: "personality", Slide: PersonalitySlide },
  { id: "summary", Slide: Summary },
];
const LAST = SLIDES.length - 1;

type TapZoneProps = {
  className: string;
  label: string;
  disabled: boolean;
  onHold: (held: boolean) => void;
  onTap: () => void;
};

/** Tap to move, hold to pause. Keyboard clicks have no press time. */
function TapZone({ className, label, disabled, onHold, onTap }: TapZoneProps) {
  const pressedAt = useRef(0);
  const release = () => onHold(false);

  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      disabled={disabled}
      onPointerDown={(event) => {
        pressedAt.current = event.timeStamp;
        onHold(true);
      }}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onClick={(event) => {
        const wasHold =
          pressedAt.current > 0 &&
          event.timeStamp - pressedAt.current > HOLD_MS;
        pressedAt.current = 0;
        if (!wasHold) onTap();
      }}
      onContextMenu={(event) => event.preventDefault()}
    />
  );
}

export default function Story({ count }: SlideProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  const step = useCallback(
    (by: number) =>
      setIndex((current) => Math.min(Math.max(current + by, 0), LAST)),
    [],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const { id, Slide } = SLIDES[index];

  return (
    <main className={styles.stage}>
      <div className={styles.card} data-slide={id} data-paused={paused || held}>
        <div className={styles.progress} aria-hidden="true">
          {SLIDES.map((slide, position) => (
            <span
              key={slide.id}
              data-state={
                position < index || (position === index && index === LAST)
                  ? "done"
                  : position === index
                    ? "active"
                    : "waiting"
              }
            >
              <i onAnimationEnd={() => step(1)} />
            </span>
          ))}
        </div>

        <div className={styles.controls}>
          <span>
            {index + 1} of {SLIDES.length}
          </span>
          {index < LAST ? (
            <button type="button" onClick={() => setPaused(!paused)}>
              {paused ? "Play" : "Pause"}
            </button>
          ) : (
            <button type="button" onClick={() => setIndex(0)}>
              Replay
            </button>
          )}
          <Link href="/">Close</Link>
        </div>

        <TapZone
          className={styles.previous}
          label="Previous slide"
          disabled={index === 0}
          onHold={setHeld}
          onTap={() => step(-1)}
        />
        <TapZone
          className={styles.next}
          label="Next slide"
          disabled={index === LAST}
          onHold={setHeld}
          onTap={() => step(1)}
        />

        <section key={id} className={styles.slide} aria-live="polite">
          <Slide count={count} />
        </section>
      </div>
    </main>
  );
}
