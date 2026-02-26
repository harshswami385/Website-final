import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { researchAreas } from "@/data/research";
import { newsItems } from "@/data/news";
import ResearchCard from "@/components/ResearchCard";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div>
      {/* Header Block */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Nano-Engineering Research Group
          </h1>
          <p className="text-muted-foreground text-lg mb-1">
            Department of Metallurgical and Materials Engineering
          </p>
          <p className="text-muted-foreground text-lg mb-6">
            Indian Institute of Technology Kharagpur
          </p>
          <Separator className="mb-6" />
          <p className="text-muted-foreground leading-relaxed">
            We welcome you to our group website. Please browse through the research
            activities and feel free to navigate this site and contact us for more
            information.
          </p>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">Research Areas</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {researchAreas.map((area) => (
              <ResearchCard key={area.id} area={area} compact />
            ))}
          </div>
          <div className="mt-6">
            <Link
              to="/research"
              className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
            >
              View all research →
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">Latest News</h2>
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
          <div className="mt-6">
            <Link
              to="/news"
              className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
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
