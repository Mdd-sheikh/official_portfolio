import { Reveal } from "@/components/Fx";

// How I work on every project. Edit the wording to match your own approach.
const principles = [
  { t: "Fast by default", d: "Pages should load in a blink on a normal phone. I optimise images, ship less JavaScript and test on real devices." },
  { t: "Secure payments", d: "Prices and totals are decided on the server, and every Razorpay payment is verified before an order is marked paid." },
  { t: "Built to be found", d: "Clean semantic markup, proper metadata and a sitemap, so search engines and people understand your site." },
  { t: "Clear communication", d: "Simple plans, honest timelines and regular updates. You always know what is done and what is next." },
];

export default function Principles() {
  return (
    <section className="principles" id="principles" aria-labelledby="principles-title">
      <Reveal>
        <p className="eyebrow">What to expect</p>
        <h2 id="principles-title" className="section-title">How I build for you</h2>
      </Reveal>
      <ol className="principle-list">
        {principles.map((p, i) => (
          <li key={p.t}>
            <Reveal delay={i * 0.08} className="principle">
              <span className="principle-n">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
