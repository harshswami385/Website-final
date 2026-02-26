import { Separator } from "@/components/ui/separator";
import { publicationCategories } from "@/data/publications";

const Publications = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Publications</h1>

        <div className="space-y-10">
          {publicationCategories.map((cat, ci) => (
            <div key={cat.category}>
              <h2 className="text-lg font-serif font-bold mb-4">{cat.category}</h2>
              <div className="space-y-0">
                {cat.publications.map((pub, pi) => (
                  <div key={pi}>
                    <div className="py-3">
                      <p className="text-sm font-medium">{pub.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {pub.authors}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <em>{pub.journal}</em>, {pub.year}
                        {pub.doi && (
                          <>
                            {" · "}
                            <a
                              href={`https://doi.org/${pub.doi}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-foreground underline underline-offset-4"
                            >
                              DOI
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                    {pi < cat.publications.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
              {ci < publicationCategories.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Publications;
