import Image from "next/image";
import { projects } from "@/lib/data";
import { Reveal } from "@/components/Fx";

// What I did on each project. Edit freely; kept to what the site itself shows.
const notes: Record<string, { role: string; did: string[] }> = {
  "Humi's Fragrance": {
    role: "Design & front-end build",
    did: [
      "Built the storefront: hero slider, featured fragrances and product browsing.",
      "Added a wishlist, cart and login so shoppers can come back and finish a purchase.",
      "Made every page responsive from phone to desktop.",
    ],
  },
  Accountune: {
    role: "UI design & front-end build",
    did: [
      "Designed the landing page and a dashboard preview for invoicing.",
      "Laid out invoice creation and payment tracking so the product is clear at a glance.",
      "Kept the interface clean, fast and easy to scan.",
    ],
  },
  Addelicius: {
    role: "Design & front-end build",
    did: [
      "Built a menu explorer and cart for ordering food online.",
      "Created a bold orange brand look that stands out.",
      "Tuned the landing page for quick loading and easy ordering on mobile.",
    ],
  },
};

export default function CaseStudies() {
  return (
    <section className="cases" id="work" aria-labelledby="cases-title">
      <Reveal>
        <p className="eyebrow">Selected work</p>
        <h2 id="cases-title" className="section-title">What I built, and how</h2>
        <p className="panel-lead">A closer look at each live project: my role, what I shipped and the tools behind it.</p>
      </Reveal>

      <div className="case-list">
        {projects.map((p, i) => {
          const n = notes[p.title];
          return (
            <Reveal key={p.title} delay={i * 0.08} className="glass case">
              <a className="case-shot" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title}`}>
                <Image src={p.image} alt={`${p.title} homepage screenshot`} width={800} height={500} />
              </a>
              <div className="case-body">
                <p className="lab-k">{p.kind}{n ? ` · ${n.role}` : ""}</p>
                <h3>{p.title}</h3>
                <p className="lab-sub">{p.blurb}</p>
                {n && (
                  <ul>
                    {n.did.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}
                <p className="case-tags">{p.tags.join(" · ")}</p>
                <a className="btn btn-ghost" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site</a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
