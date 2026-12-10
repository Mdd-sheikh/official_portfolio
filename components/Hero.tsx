import { profile, marquee } from "@/lib/data";
import { PrismaHero } from "@/components/ui/prisma-hero";

export default function Hero() {
  const loop = [...marquee, ...marquee];
  return (
    <>
      <PrismaHero
        title={profile.name}
        description={`${profile.role}. ${profile.tagline}`}
        ctaLabel="See my work"
        ctaHref="#projects-deal"
      />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {loop.map((w, i) => (
            <span key={i}>{w}<i /></span>
          ))}
        </div>
      </div>
    </>
  );
}
