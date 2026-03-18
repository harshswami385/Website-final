import { useEffect, useState } from "react";
import { ADMIN_API_BASE, fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

interface PublicationsContent {
  pageTitle?: string;
  pageSubtitle?: string;
  bannerImageUrl?: string;
  contentHtml?: string;
  scholarPublications?: ScholarPublication[];
}

interface PublicationsSettings {
  content?: PublicationsContent;
}

interface ScholarPublication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  link: string;
}

interface ScholarPublicationsResponse {
  source?: string;
  message?: string;
  profileUrl?: string;
  publications?: ScholarPublication[];
}

const fallbackContent: Required<PublicationsContent> = {
  pageTitle: "Publication",
  pageSubtitle: "Updated list of publication",
  bannerImageUrl: "/banners/publi.jpg",
  contentHtml:
    "<p><strong>Publication content will appear here once added from admin panel.</strong></p>",
};

const Publications = () => {
  const [content, setContent] = useState<Required<PublicationsContent>>(fallbackContent);
  const [scholarPublications, setScholarPublications] = useState<ScholarPublication[]>([]);
  const [scholarError, setScholarError] = useState(false);
  const [profileUrl, setProfileUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setScholarError(false);

      const settingsData = await fetchAdminJson<PublicationsSettings>("/api/public/settings/publications");

      if (cancelled) return;

      if (settingsData?.content) {
        setContent((prev) => ({
          ...prev,
          ...settingsData.content,
        }));

        if (Array.isArray(settingsData.content.scholarPublications)) {
          setScholarPublications(settingsData.content.scholarPublications);
        }
      }

      setLoading(false);
      setRefreshing(true);

      let scholarData: ScholarPublicationsResponse | null = null;
      let scholarOk = false;

      try {
        const scholarRes = await fetch(`${ADMIN_API_BASE}/api/public/publications/scholar?limit=100`);
        scholarData = (await scholarRes.json()) as ScholarPublicationsResponse;
        scholarOk = scholarRes.ok;
      } catch {
        scholarOk = false;
      }

      if (cancelled) return;

      if (!scholarOk) {
        setScholarError(true);
      }

      if (scholarData?.profileUrl) {
        setProfileUrl(scholarData.profileUrl);
      }

      if (Array.isArray(scholarData?.publications) && scholarData.publications.length > 0) {
        setScholarPublications(scholarData.publications);
      } else if (scholarData?.message) {
        setScholarError(true);
      }

      setRefreshing(false);
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="py-12 bg-muted min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <ContentLoader message="Loading latest publications..." minHeightClass="min-h-[70vh]" />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-muted min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
          <img
            src={content.bannerImageUrl || "/banners/publi.jpg"}
            alt="Publications banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="relative z-10 flex flex-col justify-center h-full px-8">
            <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">{content.pageTitle}</h1>
            <div className="text-section text-background font-semibold mb-1">{content.pageSubtitle}</div>
          </div>
        </div>

        <div className="prose prose-lg max-w-6xl mx-auto bg-background p-8 rounded-lg border border-border shadow-sm">
          {scholarPublications.length > 0 ? (
            <div className="not-prose">
              {refreshing && (
                <div className="mb-4 text-xs text-muted-foreground">Refreshing latest publications...</div>
              )}
              <ol className="space-y-4 list-decimal pl-5">
                {scholarPublications.map((item, index) => (
                  <li key={`${item.title}-${index}`}>
                    <p className="font-medium text-foreground">{item.title}</p>
                    {item.authors && <p className="text-sm text-muted-foreground">{item.authors}</p>}
                    <p className="text-sm text-muted-foreground">
                      {[item.venue, item.year].filter(Boolean).join(" - ")}
                    </p>
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer" className="text-sm underline text-primary">
                        Open publication
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <>
              {scholarError && (
                <div className="mb-4 rounded border bg-amber-50 px-3 py-2 text-sm text-amber-800">
                  Live Google Scholar sync is temporarily unavailable. Showing admin publication content below.
                  {profileUrl && (
                    <>
                      {" "}
                      <a className="underline" href={profileUrl} target="_blank" rel="noreferrer">
                        View profile on Google Scholar
                      </a>
                    </>
                  )}
                </div>
              )}
              <div dangerouslySetInnerHTML={{ __html: content.contentHtml }} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Publications;
