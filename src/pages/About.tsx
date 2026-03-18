import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, ExternalLink } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

interface TeamMember {
  name?: string;
  position?: string;
  institution?: string;
  email?: string;
  emails?: string[];
  previous_positions?: Array<{ position?: string; institution?: string; timings?: string }>;
  qualifications?: string;
  scholar_link?: string;
  researchgate_link?: string;
}

interface PublicTeamResponse {
  professor: TeamMember | null;
}

const fallbackProfessor: TeamMember = {
  name: "Prof. Chandra Sekhar Tiwary",
  position: "Assistant Professor, IIT Kharagpur (2018-Present)",
  institution: "Department of Metallurgical and Materials Engineering, IIT Kharagpur",
  qualifications: "PhD - Indian Institute of Science (IISc), Bangalore\nB.Tech - National Institute of Technology (NIT), Durgapur",
  email: "chandra.tiwary@metal.iitkgp.ac.in",
  scholar_link: "https://scholar.google.com/citations?user=EXAMPLE",
  researchgate_link: "https://www.researchgate.net/profile/Chandra-Sekhar-Tiwary",
};

const About = () => {
  const [professor, setProfessor] = useState<TeamMember>(fallbackProfessor);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchAdminJson<PublicTeamResponse>("/api/public/team");
        if (data?.professor) {
          setProfessor((prev) => ({ ...prev, ...data.professor }));
        }
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const positions = useMemo(() => {
    const entries = [] as string[];

    if (professor.position) entries.push(professor.position);
    if (Array.isArray(professor.previous_positions)) {
      professor.previous_positions.forEach((item) => {
        const row = [item.position, item.institution, item.timings].filter(Boolean).join(", ");
        if (row) entries.push(row);
      });
    }

    return entries;
  }, [professor.position, professor.previous_positions]);

  const education = useMemo(() => {
    return String(professor.qualifications || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }, [professor.qualifications]);

  const emails = useMemo(() => {
    const list = Array.isArray(professor.emails) ? professor.emails : [];
    if (professor.email) list.unshift(professor.email);
    return Array.from(new Set(list.filter(Boolean)));
  }, [professor.email, professor.emails]);

  if (loading) {
    return (
      <div id="about" className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <ContentLoader message="Loading about section..." minHeightClass="min-h-[260px]" />
        </div>
      </div>
    );
  }

  return (
    <div id="about" className="py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">About</h1>

        <Card className="border rounded-md shadow-none mb-8">
          <CardContent className="py-6">
            <h2 className="text-xl font-serif font-bold mb-1">{professor.name}</h2>
            <p className="text-sm text-muted-foreground mb-4">
              {professor.institution || "Principal Investigator · Nano-Engineering Research Group"}
            </p>
            <Separator className="mb-4" />

            <h3 className="text-sm font-semibold mb-2">Positions</h3>
            <ul className="text-sm text-muted-foreground space-y-1 mb-4">
              {positions.map((p, i: number) => (
                <li key={i}>• {p}</li>
              ))}
            </ul>

            <h3 className="text-sm font-semibold mb-2">Education</h3>
            <ul className="text-sm text-muted-foreground space-y-1 mb-4">
              {education.map((e, i: number) => (
                <li key={i}>• {e}</li>
              ))}
            </ul>

            <Separator className="mb-4" />

            <div className="flex flex-col gap-2 text-sm">
              {emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <Mail size={14} />
                  {email}
                </a>
              ))}
              {professor.scholar_link && (
                <a
                  href={professor.scholar_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <ExternalLink size={14} />
                  Google Scholar
                </a>
              )}
              {professor.researchgate_link && (
                <a
                  href={professor.researchgate_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <ExternalLink size={14} />
                  ResearchGate
                </a>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
