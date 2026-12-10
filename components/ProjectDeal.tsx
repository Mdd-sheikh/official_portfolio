import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { projects } from "@/lib/data";

// Plain CSS background images (not <img>): each card face is drawn many times for the curl effect.
const cards: DealCard[] = projects.map((p, i) => ({
  label: `${p.title}: ${p.kind}. ${p.blurb}`,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#1f1f1d)] text-[var(--deal-ink,#e1e0cc)] [container-type:size]">
      <div className="flex h-full flex-col gap-[4cqw] p-[5cqw]">
        <div
          className="min-h-0 flex-1 rounded-[4cqw] bg-cover bg-top"
          style={{ backgroundImage: `url(${p.image})` }}
        />
        <div className="flex items-end justify-between gap-[3cqw]">
          <div>
            <span className="block text-[9cqw] leading-none font-medium tracking-[-0.05em]">{p.title}</span>
            <span className="mt-[2cqw] block text-[4cqw] leading-tight text-[var(--deal-mute,rgb(225_224_204/0.62))]">{p.kind}</span>
          </div>
          <span className="text-[4.5cqw] text-[var(--deal-mute,rgb(225_224_204/0.62))]">0{i + 1}</span>
        </div>
      </div>
    </div>
  ),
}));

export default function ProjectDeal() {
  return (
    <div id="projects-deal">
      <CardDeal
        cards={cards}
        columns={3}
        aspect={1.2}
        radius={32}
        length={3.2}
        tint="#e1e0cc"
        tintInk="#0c0c0c"
        shade="#000000"
        curl={90}
      >
        <div className="absolute inset-0 bg-[var(--bg)]" />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 pb-[6svh] text-center">
          <h2
            className="text-[clamp(2.6rem,9vw,8rem)] leading-[0.9] font-medium tracking-[-0.06em] text-balance"
            style={{
              opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
              translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
              filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
            }}
          >
            Three projects.
            <span className="block opacity-60">Scroll to deal them.</span>
          </h2>
        </div>
      </CardDeal>
    </div>
  );
}
