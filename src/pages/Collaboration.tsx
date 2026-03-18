import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

interface Collaborator {
  id: string;
  name: string;
  title?: string;
  institution?: string;
  profile_link?: string;
}

interface PublicCollaboratorsResponse {
  international: Collaborator[];
  national: Collaborator[];
}

const Collaboration = () => {
  const [international, setInternational] = useState<Collaborator[]>([]);
  const [national, setNational] = useState<Collaborator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchAdminJson<PublicCollaboratorsResponse>("/api/public/collaborators");
        if (!data) return;

        if (Array.isArray(data.international)) setInternational(data.international);
        if (Array.isArray(data.national)) setNational(data.national);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  if (loading) {
    return (
      <div className="py-12 bg-muted min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <ContentLoader message="Loading collaborators..." minHeightClass="min-h-[70vh]" />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-muted min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
          <img
            src="/banners/collab.jpg"
            alt="Collaboration banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="relative z-10 flex flex-col justify-center h-full px-8">
            <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">Research Collaboration</h1>
            <div className="text-section text-background font-semibold mb-1">International and National Partners</div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-section font-serif font-bold mb-6 text-primary">International Collaborators</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {international.map((collab) => (
              <div key={collab.id} className="bg-background border border-border rounded-lg p-6 shadow-sm">
                <div className="font-serif font-semibold text-lg mb-1 text-accent">{collab.name}</div>
                <div className="text-sm text-muted-foreground mb-2">{collab.title || collab.institution}</div>
                {collab.profile_link && (
                  <a href={collab.profile_link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4 hover:text-accent">
                    View Profile
                  </a>
                )}
              </div>
            ))}
            {international.length === 0 && <div className="text-sm text-muted-foreground">No international collaborators found.</div>}
          </div>
        </section>

        <Separator className="my-10" />

        <section>
          <h2 className="text-section font-serif font-bold mb-6 text-primary">National Collaborators</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {national.map((collab) => (
              <div key={collab.id} className="bg-background border border-border rounded-lg p-6 shadow-sm">
                <div className="font-serif font-semibold text-lg mb-1 text-accent">{collab.name}</div>
                <div className="text-sm text-muted-foreground mb-2">{collab.title || collab.institution}</div>
                {collab.profile_link && (
                  <a href={collab.profile_link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4 hover:text-accent">
                    View Profile
                  </a>
                )}
              </div>
            ))}
            {national.length === 0 && <div className="text-sm text-muted-foreground">No national collaborators found.</div>}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Collaboration;
