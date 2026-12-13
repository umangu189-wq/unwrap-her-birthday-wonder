import { useState } from "react";
import teddy from "@/assets/birthday-teddy.png.asset.json";
import { balloonMessages, popBalloon, allBalloonsPopped } from "@/lib/birthday";

export function BirthdayBalloons({ onComplete }: { onComplete: () => void }) {
  const [popped, setPopped] = useState<number[]>([]);
  const [latest, setLatest] = useState("A tiny secret is hiding in every balloon…");
  const complete = allBalloonsPopped(popped);
  return (
    <section id="balloons" className="relative z-10 px-6 py-24 text-center">
      <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase">your first little mission</p>
      <h2 className="mt-4 font-display text-5xl md:text-6xl">pop a balloon, <em className="text-primary">steal a secret</em></h2>
      <p className="mt-4 text-muted-foreground">No loud bangs. Just dangerously cute confessions. Pop all six to unlock your flowers.</p>
      <p className="mt-6 text-sm text-wine" aria-live="polite">{popped.length} / 6 secrets discovered</p>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-3">
        {balloonMessages.map((message, i) => (
          <div key={message} className="balloon-slot">
            {popped.includes(i) ? <div className="secret-note fade-up"><span className="text-gold text-2xl" aria-hidden>✦</span><p className="mt-3 font-display text-xl italic">{message}</p></div> :
              <button className={`birthday-balloon balloon-tone-${i % 3}`} aria-label={`Pop balloon ${i + 1}`} onClick={() => {
                const next = popBalloon(popped, i); setPopped(next); setLatest(message);
                if (allBalloonsPopped(next)) onComplete();
              }}><span aria-hidden>♡</span><span className="balloon-number">{String(i + 1).padStart(2, "0")}</span></button>}
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 min-h-14 max-w-lg font-script text-3xl text-wine" role="status">{complete ? "All your secrets are out… your bouquet is waiting below 🌷" : latest}</p>
    </section>
  );
}

export function BirthdayBouquet({ unlocked, accepted, onAccept }: { unlocked: boolean; accepted: boolean; onAccept: () => void }) {
  return (
    <section id="bouquet" className="relative z-10 px-6 py-24 text-center">
      <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase">a special delivery</p>
      <h2 className="mt-4 font-display text-5xl md:text-6xl">flowers for <em className="text-primary">my favourite girl</em></h2>
      <div className="bouquet-wrap mx-auto mt-10 max-w-lg">
        <div className={`flower-bouquet ${accepted ? "bouquet-open" : ""}`} aria-hidden>
          {Array.from({length: 9}, (_, i) => <span key={i} style={{ "--flower-index": i } as React.CSSProperties}>🌷</span>)}
          <div className="bouquet-ribbon">🎀</div>
        </div>
        <p className="relative font-script text-3xl text-wine">For Prakriti baby. Just because you exist.</p>
        <p className="mt-4 text-muted-foreground">If I could, I'd hand you these in person. Until then, every flower carries a little piece of my heart.</p>
        <button disabled={!unlocked || accepted} onClick={onAccept} className="mt-8 rounded-full bg-primary px-8 py-4 text-primary-foreground shadow-glow disabled:opacity-60">
          {accepted ? "Bouquet received ♡" : unlocked ? "Accept your bouquet 🌷" : "Pop all 6 balloons to unwrap these 🔒"}
        </button>
        {accepted && <p className="mt-6 text-wine fade-up" role="status">Delivery complete! Now your teddy has one more surprise… make a wish below.</p>}
      </div>
    </section>
  );
}

export function BirthdayEnding() {
  const [hugged, setHugged] = useState(false);
  return <section className="relative z-10 bg-card/60 px-6 py-20 text-center">
    <p className="text-xs tracking-[0.4em] text-muted-foreground uppercase">one last thing…</p>
    <img src={teddy.url} width={1024} height={1024} loading="lazy" alt="A cute teddy bear with roses and a little birthday cake" className="mx-auto mt-8 w-64 rounded-full" />
    <h2 className="mt-8 font-display text-5xl">Your wish is safe. <em className="text-primary">So is my heart.</em></h2>
    <p className="mx-auto mt-5 max-w-lg text-muted-foreground">Happy birthday, Prakriti baby. Wherever this year takes you, take this with you: you are loved, so very much.</p>
    <button onClick={() => setHugged(true)} className="mt-8 rounded-full bg-primary px-8 py-4 text-primary-foreground shadow-glow">{hugged ? "Another teddy hug? 🧸" : "Collect your emergency teddy hug 🧸"}</button>
    {hugged && <p className="mt-6 font-script text-3xl text-wine" role="status">Sending the biggest, warmest hug. No returns. You're stuck with me 🤭♡</p>}
    <p className="mt-12 font-script text-3xl text-wine">forever yours, your baby boy ♡</p>
  </section>;
}

export function BirthdayShare() {
  return <details className="relative z-10 mx-auto max-w-lg px-6 py-10 text-center">
    <summary className="cursor-pointer text-sm text-muted-foreground">Made for someone special? Share this surprise ♡</summary>
    <p className="mt-5 text-sm text-muted-foreground">This QR opens the published birthday website. Publish the latest surprise before sharing.</p>
    <img src="/downloads/prakriti-birthday-qr.png" alt="QR code linking to Prakriti's birthday website" width={588} height={588} loading="lazy" className="mx-auto mt-5 w-48 rounded-xl" />
    <a className="mt-5 inline-block rounded-full border border-primary/40 px-6 py-3 text-wine" href="/downloads/prakriti-birthday-qr-card.png" download="prakriti-birthday-surprise.png">Download the QR invitation</a>
  </details>;
}
