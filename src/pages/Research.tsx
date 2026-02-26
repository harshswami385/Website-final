import { Separator } from "@/components/ui/separator";
import { researchAreas } from "@/data/research";

const Research = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Research</h1>

        <div className="space-y-10">
          {researchAreas.map((area, i) => (
            <div key={area.id}>
              <h2 className="text-xl font-serif font-bold mb-3">{area.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {area.description}
              </p>

              {area.publications.length > 0 && (
                <>
                  <h3 className="text-sm font-semibold mb-2">Selected Publications</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {area.publications.map((pub, j) => (
                      <li key={j}>• {pub}</li>
                    ))}
                  </ul>
                </>
              )}

              {i < researchAreas.length - 1 && <Separator className="mt-8" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Research;
