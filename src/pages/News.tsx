import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { newsItems } from "@/data/news";

const News = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">News</h1>

        <div className="space-y-0">
          {newsItems.map((item, i) => (
            <div key={i}>
              <div className="py-4">
                <div className="flex items-start gap-3">
                  <Badge variant="secondary" className="shrink-0 mt-0.5 text-xs font-normal">
                    {item.year}
                  </Badge>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground mb-1">
                      {item.source} · {item.date}
                    </p>
                    {item.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              {i < newsItems.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
