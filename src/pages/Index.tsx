import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { researchAreas } from "@/data/research";
import { newsItems } from "@/data/news";
import ResearchCard from "@/components/ResearchCard";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div>
      {/* Hero Banner Section */}
      <section className="relative h-[340px] md:h-[420px] w-full overflow-hidden">
        <img
          src="/banners/Home.jpg"
          alt="Academic research banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="relative z-10 flex flex-col justify-center h-full max-w-6xl mx-auto px-6">
          <div className="mb-2 text-xs font-semibold text-accent tracking-widest uppercase">
            Indian Institute of Technology Kharagpur
          </div>
          <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">
            Nano-Engineering Research Group
          </h1>
          <div className="text-section text-background font-semibold mb-1">
            Advanced Materials Research
          </div>
          <div className="text-sm text-background/90 max-w-xl">
            Department of Metallurgical and Materials Engineering
          </div>
          <div className="mt-4 text-background/80 text-base max-w-xl">
            <span className="italic">Research-driven. Institutional. Confident.</span>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-14 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-section font-serif mb-8 border-l-4 border-accent pl-4">Research Areas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {researchAreas.map((area) => (
              <ResearchCard key={area.id} area={area} compact />
            ))}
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

      {/* Latest News */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-section font-serif mb-8 border-l-4 border-accent pl-4">Latest News</h2>
          <div className="space-y-0">
            {newsItems.slice(0, 3).map((item, i) => (
              <div key={i}>
                <div className="py-3">
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="shrink-0 mt-0.5 text-xs font-normal">
                      {item.year}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.source} · {item.date}
                      </p>
                    </div>
                  </div>
                </div>
                {i < 2 && <Separator />}
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/news"
              className="text-sm text-accent hover:text-accent-foreground underline underline-offset-4"
            >
              All news →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
