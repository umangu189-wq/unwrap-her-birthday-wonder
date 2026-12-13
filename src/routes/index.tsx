import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import teddy from "@/assets/birthday-teddy.png.asset.json";
import { isBirthday } from "@/lib/birthday";
import { BirthdayBalloons, BirthdayBouquet, BirthdayEnding, BirthdayShare } from "@/components/birthday-surprises";
import p1 from "@/assets/her-photo-1.png.asset.json";
import p2 from "@/assets/her-photo-2.png.asset.json";
import p3 from "@/assets/her-photo-3.png.asset.json";
import p4 from "@/assets/her-photo-4.png.asset.json";
import p5 from "@/assets/her-photo-5.png.asset.json";
import p6 from "@/assets/her-photo-6.png.asset.json";
import p7 from "@/assets/her-photo-7.png.asset.json";

const NAME = "Prakriti baby";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Happy Birthday, ${NAME} ♡` },
      { name: "description", content: "A little world made just for you, on your birthday." },
      { property: "og:title", content: `Happy Birthday, ${NAME} ♡` },
      { property: "og:description", content: "A little world made just for you, on your birthday." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://unwrap-her-birthday-wonder.lovable.app/downloads/prakriti-birthday-qr-card.png" },
    ],
  }),
  component: Index,
});

const polaroids = [
  { src: p1.url, cap: "that look ♡", rot: "-6deg" },
  { src: p2.url, cap: "my favourite view", rot: "4deg" },
  { src: p3.url, cap: "queen energy", rot: "-3deg" },
  { src: p4.url, cap: "how are you real?", rot: "5deg" },
  { src: p5.url, cap: "forever this", rot: "-4deg" },
  { src: p6.url, cap: "illegal levels of cute", rot: "3deg" },
  { src: p7.url, cap: "certified heartbreaker", rot: "-5deg" },
];

const reasons = [
  ["Your laugh", "It turns ordinary days into ones I want to keep forever."],
  ["Your eyes", "Galaxies have nothing on the way you look at the world."],
  ["Your heart", "Soft, brave, and kinder than you'll ever admit."],
  ["Your chaos", "Even your moods are my favourite weather."],
  ["Your voice", "My calm on loud days, my music on quiet ones."],
  ["Just you", "No reason. No logic. Simply, entirely, you."],
];

function Petals() {
  const [items, setItems] = useState<{ l: number; d: number; s: number; k: string }[]>([]);
  useEffect(() => {
    setItems(Array.from({ length: 22 }, (_, i) => ({
      l: Math.random() * 100, d: Math.random() * 12, s: 10 + Math.random() * 12,
      k: ["❀", "♡", "✿", "✦"][i % 4] ?? "♡",
    })));
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {items.map((p, i) => (
        <span key={i} className="petal text-primary/40"
          style={{ left: `${p.l}%`, animationDelay: `${p.d}s`, animationDuration: `${p.s}s` }}>{p.k}</span>
      ))}
    </div>
  );
}

function Confetti({ go }: { go: number }) {
  const [bits, setBits] = useState<{ l: number; c: string; d: number }[]>([]);
  useEffect(() => {
    if (!go) return;
    const cs = ["var(--primary)", "var(--gold)", "var(--blush)", "var(--wine)"];
    setBits(Array.from({ length: 90 }, (_, i) => ({ l: Math.random() * 100, c: cs[i % 4] ?? "red", d: Math.random() * 0.8 })));
    const t = setTimeout(() => setBits([]), 4200);
    return () => clearTimeout(t);
  }, [go]);
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <span key={i} className="confetti" style={{ left: `${b.l}%`, background: b.c, animationDelay: `${b.d}s` }} />
      ))}
    </div>
  );
}

const loadingLines = [
  "Detecting birthday girl… 👀",
  "Scanning cuteness levels… ERROR: too high 🚨",
  "Bribing the cake with more chocolate… 🍫",
  "Hiding embarrassing photos (just kidding, they're coming) 😈",
  "Asking the moon for permission… 🌙",
  "Almost there… don't you dare close this tab 😤",
];

const noTexts = ["No", "are you sure?", "think again 🤨", "wrong button", "nope, try again", "I'm telling mom", "just press YES 😭"];

function Intro({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<"date" | "load" | "quiz" | "count" | "gift">("date");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [dateError, setDateError] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [pct, setPct] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [n, setN] = useState(3);

  useEffect(() => {
    if (stage !== "load") return;
    const t = setInterval(() => setPct((v) => {
      if (v >= 99) { clearInterval(t); setTimeout(() => setStage("quiz"), 1400); return 99; }
      return v + 1;
    }), 70);
    return () => clearInterval(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "count") return;
    if (n === 0) { setStage("gift"); return; }
    const t = setTimeout(() => setN(n - 1), 900);
    return () => clearTimeout(t);
  }, [stage, n]);

  const runAway = () => {
    setNoCount((c) => c + 1);
    setNoPos({ x: (Math.random() - 0.5) * 500, y: (Math.random() - 0.5) * 300 });
  };

  return (
    <main className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
      <Petals />
      {stage === "date" && (
        <div className="relative z-10 w-full max-w-lg fade-up">
          <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase">a secret little world, just for you</p>
          <img src={teddy.url} width={1024} height={1024} fetchPriority="high" alt="Your birthday teddy waiting with cake and roses" className="mx-auto mt-6 w-48 rounded-full shadow-glow sm:w-56" />
          <p className="mt-6 font-script text-4xl text-primary">psst… birthday girl</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">Only <em className="text-primary">you</em> have the key.</h1>
          <p className="mt-4 text-muted-foreground">Enter your birthday to unlock something made with a whole lot of love. No year needed ♡</p>
          <form className="mt-8" onSubmit={(e) => { e.preventDefault(); if (isBirthday(month, day)) { setDateError(""); setStage("load"); } else setDateError("Hmm… the teddy says that's not your birthday 🤭 Try again, baby."); }}>
            <div className="grid grid-cols-2 gap-4 text-left">
              <label className="text-sm text-wine">Birthday month<select required value={month} onChange={(e) => setMonth(e.target.value)} className="mt-2 w-full rounded-2xl border border-primary/30 bg-background p-4 text-foreground"><option value="">Choose month</option>{["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((m, i) => <option key={m} value={String(i + 1)}>{m}</option>)}</select></label>
              <label className="text-sm text-wine">Birthday day<select required value={day} onChange={(e) => setDay(e.target.value)} className="mt-2 w-full rounded-2xl border border-primary/30 bg-background p-4 text-foreground"><option value="">Choose day</option>{Array.from({ length: 31 }, (_, i) => <option key={i} value={String(i + 1)}>{i + 1}</option>)}</select></label>
            </div>
            <p className="mt-4 min-h-10 text-sm text-wine" role="alert">{dateError}</p>
            <button disabled={!ready} className="rounded-full bg-primary px-10 py-4 text-primary-foreground shadow-glow">Unlock my surprise ♡</button>
          </form>
          <p className="mt-8 text-xs tracking-widest text-muted-foreground">FROM YOUR BABY BOY · WITH LOVE</p>
        </div>
      )}
      {stage === "load" && (
        <div className="relative z-10 w-full max-w-md fade-up">
          <p className="font-script text-4xl text-primary">loading your birthday…</p>
          <div className="mt-8 h-3 overflow-hidden rounded-full bg-card">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-3 font-display text-3xl">{pct}%</p>
          <p className="mt-4 h-6 text-muted-foreground">{pct >= 99 ? "stuck at 99%… classic 🙄 hold on…" : loadingLines[Math.floor(pct / 17)]}</p>
        </div>
      )}
      {stage === "quiz" && (
        <div className="relative z-10 fade-up">
          <p className="text-xs tracking-[0.5em] text-muted-foreground uppercase">security check 🔒</p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl">Are you the <em className="text-primary">prettiest girl</em> alive?</h1>
          <p className="mt-3 text-muted-foreground">only she is allowed past this point.</p>
          <div className="relative mt-12 flex items-center justify-center gap-6">
            <button onClick={() => setStage("count")}
              className="rounded-full bg-primary px-10 py-4 text-primary-foreground shadow-glow transition"
              style={{ transform: `scale(${1 + noCount * 0.15})` }}>Yes, obviously 💅</button>
            <button onMouseEnter={runAway} onClick={runAway}
              className="rounded-full border border-primary/40 px-8 py-4 transition-transform duration-300"
              style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}>{noTexts[Math.min(noCount, noTexts.length - 1)]}</button>
          </div>
        </div>
      )}
      {stage === "count" && (
        <div className="relative z-10">
          <p className="text-muted-foreground">access granted ✅ brace yourself…</p>
          <p key={n} className="countdown font-display text-[10rem] leading-none text-primary">{n}</p>
        </div>
      )}
      {stage === "gift" && (
        <div className="relative z-10">
          <p className="font-script text-3xl text-primary fade-up">psst…</p>
          <h1 className="mt-2 font-display text-5xl italic md:text-7xl fade-up">someone made you something</h1>
          <button onClick={onDone} className="gift relative mt-14 text-8xl" aria-label="Open your gift">
            🎁
            <span className="absolute -bottom-10 left-1/2 w-max -translate-x-1/2 font-body text-sm tracking-[0.3em] text-muted-foreground uppercase">tap to open</span>
          </button>
        </div>
      )}
    </main>
  );
}

const warnings = [
  ["⚠️", "May cause sudden smiling in public"],
  ["🚨", "Cuteness exceeds legal limits in 47 countries"],
  ["🍰", "Will steal the last bite of cake. Every. Time."],
  ["😤", "Mood can switch faster than WiFi drops"],
  ["💘", "Side effect: baby boy permanently obsessed"],
  ["🐼", "Sleeps like a panda, eats like a pro"],
];

function Mystery() {
  const [shown, setShown] = useState<number[]>([]);
  const items = [
    { src: p6.url, hint: "tap if you dare 👀", reveal: "caught being too pretty 📸" },
    { src: p7.url, hint: "top secret file 🔒", reveal: "evidence of a heart thief 🕵️‍♀️" },
  ];
  return (
    <div className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-10">
      {items.map((it, i) => {
        const on = shown.includes(i);
        return (
          <button key={it.src} onClick={() => setShown((x) => [...x, i])} className="group w-64 text-center" aria-label={on ? it.reveal : it.hint}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border-4 border-card shadow-glow">
              <img src={it.src} alt="" loading="lazy" className={`h-full w-full object-cover transition-all duration-1000 ${on ? "" : "scale-110 blur-xl"}`} />
              {!on && <span className="absolute inset-0 grid place-items-center font-display text-7xl text-primary-foreground">?</span>}
            </div>
            <p className="mt-4 font-script text-2xl text-wine">{on ? it.reveal : it.hint}</p>
          </button>
        );
      })}
    </div>
  );
}

function Index() {
  const [opened, setOpened] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [taps, setTaps] = useState(0);
  const [lit, setLit] = useState(true);
  const [boom, setBoom] = useState(0);
  const [balloonsDone, setBalloonsDone] = useState(false);
  const [bouquetAccepted, setBouquetAccepted] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [flipped, setFlipped] = useState<number[]>([]);

  const celebrate = () => setBoom((b) => b + 1);

  if (!opened) return <Intro onDone={() => { setOpened(true); celebrate(); }} />;

  return (
    <main className="grain relative overflow-hidden bg-background font-body text-foreground">
      <Petals />
      <Confetti go={boom} />

      {/* Opening */}
      <section className="relative z-10 grid min-h-screen items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-16">
        <div className="fade-up">
          <p className="text-xs tracking-[0.5em] text-muted-foreground uppercase">13 · DECEMBER · a very special day</p>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] md:text-8xl">
            Happy <em className="text-primary">Birthday,</em>
          </h1>
          <p className="mt-2 font-script text-6xl text-wine md:text-7xl">{NAME}</p>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            The world got a little softer, a little brighter, and infinitely more beautiful the day you arrived. Scroll slowly — every part of this was made for you.
          </p>
          <a href="#balloons" className="mt-10 inline-block rounded-full bg-primary px-8 py-4 text-sm tracking-widest text-primary-foreground uppercase shadow-glow transition hover:-translate-y-1">
            your first surprise ↓
          </a>
          <div className="mt-8 flex max-w-md items-center gap-4 rounded-3xl border border-primary/20 bg-card/60 p-3">
            <img src={teddy.url} width={1024} height={1024} alt="A birthday teddy with cake" className="size-24 shrink-0 rounded-2xl" />
            <p className="font-display text-xl italic text-wine">Your tiny party planner is ready. He brought cake. And absolutely no chill. 🧸</p>
          </div>
        </div>
        <div className="relative mx-auto w-72 md:w-96">
          <div className="arch-frame float overflow-hidden">
            <img src={p3.url} alt="Her, glowing" className="h-full w-full object-cover" fetchPriority="high" />
          </div>
          <span className="absolute -top-6 -left-8 font-script text-4xl text-primary rotate-[-12deg]">the birthday girl</span>
          <span className="sparkle absolute -right-4 top-10 text-3xl text-gold">✦</span>
          <span className="sparkle absolute -left-6 bottom-16 text-2xl text-gold" style={{ animationDelay: "1s" }}>✦</span>
        </div>
      </section>

      {/* Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-primary/20 bg-card/60 py-4">
        <div className="marquee whitespace-nowrap font-display text-2xl italic text-primary">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>happy birthday ♡ the prettiest soul ♡ my sunshine ♡ another year of you ♡ make a wish ♡ happy birthday ♡ the prettiest soul ♡ my sunshine ♡ another year of you ♡ make a wish ♡&nbsp;</span>
          ))}
        </div>
      </div>

      <BirthdayBalloons onComplete={() => { setBalloonsDone(true); celebrate(); }} />

      {/* Gallery */}
      <section className="relative z-10 px-6 py-28 md:px-16">
        <p className="text-center text-xs tracking-[0.5em] text-muted-foreground uppercase">chapter one</p>
        <h2 className="mt-3 text-center font-display text-5xl md:text-6xl">a gallery of <em className="text-primary">you</em></h2>
        <div className="mx-auto mt-16 flex max-w-6xl flex-wrap justify-center gap-8">
          {polaroids.map((p) => (
            <figure key={p.src} className="polaroid w-52 md:w-60" style={{ ["--r" as string]: p.rot }}>
              <img src={p.src} alt={p.cap} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              <figcaption className="pt-3 text-center font-script text-2xl text-wine">{p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Mystery */}
      <section className="relative z-10 px-6 py-24">
        <p className="text-center text-xs tracking-[0.5em] text-muted-foreground uppercase">classified 🔒</p>
        <h2 className="mt-3 text-center font-display text-5xl md:text-6xl">two <em className="text-primary">secret</em> files</h2>
        <p className="mt-4 text-center text-muted-foreground">they're blurred for your own safety. proceed with caution.</p>
        <Mystery />
      </section>

      {/* Warning label */}
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-3xl -rotate-1 rounded-3xl border-4 border-dashed border-wine bg-card p-8 md:p-12">
          <p className="font-display text-4xl text-wine md:text-5xl">⚠️ Official Warning Label</p>
          <p className="mt-2 text-muted-foreground">Product: one (1) birthday girl. Handle with love.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {warnings.map(([e, t]) => (
              <li key={t} className="wobble flex items-start gap-3 rounded-2xl bg-background p-4">
                <span className="text-2xl">{e}</span><span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reasons */}
      <section className="relative z-10 bg-card/50 px-6 py-28 md:px-16">
        <p className="text-center text-xs tracking-[0.5em] text-muted-foreground uppercase">chapter two</p>
        <h2 className="mt-3 text-center font-display text-5xl md:text-6xl">things I adore <em className="text-primary">about you</em></h2>
        <p className="mt-4 text-center text-muted-foreground">tap each card ♡</p>
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([t, d], i) => {
            const f = flipped.includes(i);
            return (
              <button key={t} onClick={() => setFlipped((x) => f ? x.filter((n) => n !== i) : [...x, i])}
                className={`flip h-48 ${f ? "is-flipped" : ""}`} aria-label={t}>
                <div className="flip-inner">
                  <div className="flip-face flex flex-col items-center justify-center rounded-3xl border border-primary/20 bg-background">
                    <span className="font-display text-6xl text-primary/30">0{i + 1}</span>
                    <span className="mt-2 font-display text-2xl italic">{t}</span>
                  </div>
                  <div className="flip-face flip-back flex items-center justify-center rounded-3xl bg-primary p-6 text-primary-foreground">
                    <p className="font-display text-xl italic leading-snug">{d}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Letter */}
      <section id="letter" className="relative z-10 px-6 py-28">
        <p className="text-center text-xs tracking-[0.5em] text-muted-foreground uppercase">chapter three</p>
        <h2 className="mt-3 text-center font-display text-5xl md:text-6xl">a letter, <em className="text-primary">just for you</em></h2>
        {!letterOpen ? (
          <>
          <button onClick={() => { if (taps >= 2) setLetterOpen(true); else setTaps(taps + 1); }} key={taps} className="envelope shake mx-auto mt-16 block" aria-label="Open the letter">
            <div className="env-flap" />
            <span className="env-seal">♡</span>
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-script text-2xl text-wine">for {NAME}</span>
          </button>
          <p className="mt-6 text-center text-muted-foreground">{["it's sealed tight… tap it 💌", "hmm, it's resisting. again! 😤", "one more… it's almost open 👀"][taps]}</p>
          </>
        ) : (
          <article className="paper fade-up mx-auto mt-16 max-w-2xl rounded-sm px-8 py-14 md:px-16">
            <p className="font-script text-4xl text-wine">Dear {NAME},</p>
            <div className="mt-8 space-y-6 font-display text-xl leading-relaxed text-foreground/85">
              <p>Happy birthday, my favourite person in the whole world. I sat down to write this a hundred times, and every time the words felt too small for you. So forgive me if this letter is imperfect — you deserve poetry, and all I have is my heart.</p>
              <p>Do you know what you do to ordinary days? You walk into them and they turn golden. A simple message from you can fix a whole week. Your laugh is my favourite sound, and your silly moods are my favourite weather. Even on the days you don't feel beautiful, you are — in the loud way, in the quiet way, in every way.</p>
              <p>Today the universe celebrates the day it made you, and honestly, it should. Somewhere out there the stars are a little jealous, because you shine without even trying.</p>
              <p>I hope this year treats you the way you treat everyone around you — with softness, warmth, and a little bit of magic. I hope your dreams stop feeling far away. I hope you laugh until your cheeks hurt and eat way too much cake. And on the hard days, I hope you remember that someone is always, always in your corner.</p>
              <p>Thank you for being you. Thank you for letting me be a part of your story. Here's to another year of your chaos, your kindness, your beautiful face and your even more beautiful heart.</p>
              <p>Make a big wish today. And if you ever wonder whether it'll come true — just know you already made one of mine come true.</p>
            </div>
            <p className="mt-12 text-right font-script text-3xl text-wine">forever yours,<br />your baby boy ♡</p>
          </article>
        )}
      </section>

      <BirthdayBouquet unlocked={balloonsDone} accepted={bouquetAccepted} onAccept={() => { setBouquetAccepted(true); celebrate(); }} />

      {/* Cake */}
      {bouquetAccepted ? (
      <section className="relative z-10 flex flex-col items-center px-6 pt-10 pb-32 text-center">
        <p className="text-xs tracking-[0.5em] text-muted-foreground uppercase">final chapter</p>
        <h2 className="mt-3 font-display text-5xl md:text-6xl">close your eyes &amp; <em className="text-primary">make a wish</em></h2>
        <button onClick={() => { if (lit) { setLit(false); setWishMade(true); celebrate(); } else setLit(true); }}
          className="cake relative mt-20" aria-label={lit ? "Blow out the candle" : "Light the candle again"}>
          <div className="candle">{lit && <span className="flame" />}</div>
          <div className="cake-top" /><div className="cake-body" /><div className="cake-plate" />
        </button>
        <p className="mt-10 font-script text-4xl text-wine">
          {lit ? "tap the candle to blow it out" : "your wish is on its way ✨"}
        </p>
      </section>

      ) : <p className="relative z-10 px-6 pb-16 text-center text-muted-foreground">🔒 Your cake is keeping a secret… accept your bouquet first.</p>}
      {wishMade && <BirthdayEnding />}
      <BirthdayShare />

      <footer className="relative z-10 border-t border-primary/20 py-10 text-center text-sm text-muted-foreground">
        made with every bit of my heart, for you ♡
      </footer>
    </main>
  );
}
