import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

interface ResearchArea {
  id: string;
  title: string;
  summary?: string;
  description?: string;
  image_url?: string;
  banner_image?: string;
  publications?: string[];
}

interface ResearchHeader {
  title?: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  banner_image?: string;
}

interface PublicResearchResponse {
  header: ResearchHeader | null;
  areas: ResearchArea[];
}

const fallbackHeader: Required<ResearchHeader> = {
  title: "Research Areas",
  subtitle:
    "Nano-Engineering Research Group explores advanced materials, nanostructures, and bio-inspired systems.",
  image_url: "/banners/r1.jpg",
  banner_image: "/banners/r1.jpg",
};

const Research = () => {
  const [header, setHeader] = useState<ResearchHeader>(fallbackHeader);
  const [areas, setAreas] = useState<ResearchArea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchAdminJson<PublicResearchResponse>("/api/public/research");
        if (!data) return;

        if (data.header) setHeader((prev) => ({ ...prev, ...data.header }));
        if (Array.isArray(data.areas)) setAreas(data.areas);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  if (loading) {
    return (
      <div className="bg-[#FAFAFA] text-[#222222] font-sans min-h-screen">
        <ContentLoader message="Loading research areas..." minHeightClass="min-h-[70vh]" />
      </div>
    );
  }

  const banner = header.banner_image || header.image_url || "/banners/r1.jpg";

  return (
    <div className="bg-[#FAFAFA] text-[#222222] font-sans min-h-screen">
      <section className="relative w-full min-h-[320px] flex items-center justify-center overflow-hidden">
        <img src={banner} alt="Research banner" className="absolute inset-0 w-full h-full object-cover object-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 tracking-tight" style={{ color: "#7A1F1F", textShadow: "0 2px 16px #fff8" }}>
            {header.title || "Research Areas"}
          </h1>
          <p className="text-lg md:text-xl font-light text-[#222222] max-w-2xl mx-auto">
            {header.subtitle || header.description || fallbackHeader.subtitle}
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12 space-y-10">
        {areas.length === 0 && (
          <div className="rounded-xl border bg-white p-8 text-center text-gray-500">No research areas available yet.</div>
        )}

        {areas.map((area) => {
          const image = area.image_url || area.banner_image;
          const publications = Array.isArray(area.publications) ? area.publications : [];
          return (
            <section key={area.id} className="grid md:grid-cols-2 gap-8 items-start bg-white border border-[#ececec] rounded-2xl p-6 shadow-sm">
              <div className="w-full">
                <div className="w-full h-[280px] md:h-[360px] rounded-xl overflow-hidden border bg-slate-50 flex items-center justify-center">
                  {image ? (
                    <img src={image} alt={area.title} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <span className="text-xs text-slate-500">No image uploaded</span>
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-[#7A1F1F]">{area.title}</h2>
                {area.summary && <p className="text-base leading-relaxed mb-3">{area.summary}</p>}
                {area.description && <p className="text-base leading-relaxed whitespace-pre-line">{area.description}</p>}

                {publications.length > 0 && (
                  <Accordion type="single" collapsible className="w-full mt-4">
                    <AccordionItem value={`publications-${area.id}`}>
                      <AccordionTrigger className="text-lg font-semibold text-[#7A1F1F]">Selected Publications</AccordionTrigger>
                      <AccordionContent>
                        <ol className="list-decimal list-inside space-y-2 text-base">
                          {publications.map((item, idx) => (
                            <li key={`${area.id}-${idx}`}>{item}</li>
                          ))}
                        </ol>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
};

export default Research;
