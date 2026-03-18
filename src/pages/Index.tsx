import { useEffect, useState } from "react";
import ResearchCard from "@/components/ResearchCard";
import { Link } from "react-router-dom";
import About from "@/pages/About";
import { fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

interface HomepageContent {
  heroBadge?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroDepartment?: string;
  heroTagline?: string;
  heroImageUrl?: string;
}

interface HomepageSettings {
  content?: HomepageContent;
}

interface ResearchArea {
  id: string;
  title: string;
  summary?: string;
  description?: string;
}

interface PublicResearchResponse {
  areas: ResearchArea[];
}

const defaultHero: Required<HomepageContent> = {
  heroBadge: "Indian Institute of Technology Kharagpur",
  heroTitle: "Nano-Engineering Research Group",
  heroSubtitle: "Advanced Materials Research",
  heroDepartment: "Department of Metallurgical and Materials Engineering",
  heroTagline: "Research-driven. Institutional. Confident.",
  heroImageUrl: "/banners/Home.jpg",
};

const Index = () => {
  const [hero, setHero] = useState(defaultHero);
  const [areas, setAreas] = useState<ResearchArea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [homepage, research] = await Promise.all([
          fetchAdminJson<HomepageSettings>("/api/public/settings/homepage"),
          fetchAdminJson<PublicResearchResponse>("/api/public/research"),
        ]);

        if (homepage?.content) {
          setHero((prev) => ({ ...prev, ...homepage.content }));
        }

        if (Array.isArray(research?.areas)) {
          setAreas(research.areas);
        }
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-muted">
        <ContentLoader message="Loading homepage..." minHeightClass="min-h-[70vh]" />
      </div>
    );
  }

  return (
    <div>
      {/* Hero Banner Section */}
      <section className="relative h-[340px] md:h-[420px] w-full overflow-hidden">
        <img
          src={hero.heroImageUrl || "/banners/Home.jpg"}
          alt="Academic research banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="relative z-10 flex flex-col justify-center h-full max-w-6xl mx-auto px-6">
          <div className="mb-2 text-xs font-semibold text-accent tracking-widest uppercase">
            {hero.heroBadge}
          </div>
          <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">
            {hero.heroTitle}
          </h1>
          <div className="text-section text-background font-semibold mb-1">
            {hero.heroSubtitle}
          </div>
          <div className="text-sm text-background/90 max-w-xl">
            {hero.heroDepartment}
          </div>
          <div className="mt-4 text-background/80 text-base max-w-xl">
            <span className="italic">{hero.heroTagline}</span>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-14 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-section font-serif mb-8 border-l-4 border-accent pl-4">Research Areas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {areas.length > 0
              ? areas.map((area) => (
                  <ResearchCard
                    key={area.id}
                    area={{
                      id: area.id,
                      title: area.title,
                      summary: area.summary || area.description || "",
                      description: area.description || area.summary || "",
                    }}
                    compact
                  />
                ))
              : null}
          </div>
          <div className="mt-8">
            <Link
              to="/research"
              className="text-sm text-accent hover:text-accent-foreground underline underline-offset-4"
            >
              View all research →
            </Link>
          </div>
        </div>
      </section>

      {/* News removed */}

      {/* About (inlined on Home) */}
      <About />
    </div>
  );
};

export default Index;
