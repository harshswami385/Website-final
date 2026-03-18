import { useEffect, useMemo, useState } from "react";
import { fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

interface TeamMember {
  id: string;
  name: string;
  role?: string;
  position?: string;
  institution?: string;
  qualifications?: string;
  previous_positions?: Array<{
    position?: string;
    institution?: string;
    timings?: string;
  }>;
  research_area?: string;
  email?: string;
  emails?: string[];
  hometown?: string;
  awards?: string;
  bio?: string;
  image_url?: string;
  scholar_link?: string;
  researchgate_link?: string;
  profile_link?: string;
}

interface PublicTeamResponse {
  professor: TeamMember | null;
  members: TeamMember[];
}

const fallbackProfessor: TeamMember = {
  id: "professor",
  name: "Prof. Chandra Sekhar Tiwary",
  position: "Assistant Professor (Aug 2018 - Present)",
  institution: "Indian Institute of Technology, Kharagpur",
  email: "chandra.tiwary@metal.iitkgp.ac.in",
  image_url: "/banners/img9.jpg",
};

const roleLabel = (role: string) =>
  role
    .replace(/_/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

const Team = () => {
  const [professor, setProfessor] = useState<TeamMember>(fallbackProfessor);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchAdminJson<PublicTeamResponse>("/api/public/team");
        if (!data) return;

        if (data.professor) setProfessor((prev) => ({ ...prev, ...data.professor }));
        if (Array.isArray(data.members)) setMembers(data.members);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, TeamMember[]>();
    members.forEach((member) => {
      const key = member.role || "member";
      if (!map.has(key)) map.set(key, []);
      map.get(key)?.push(member);
    });
    return Array.from(map.entries());
  }, [members]);

  const professorEmails = useMemo(() => {
    const list = [professor.email, ...(Array.isArray(professor.emails) ? professor.emails : [])]
      .map((item) => String(item || "").trim())
      .filter(Boolean);
    return Array.from(new Set(list));
  }, [professor.email, professor.emails]);

  const professorPreviousPositions = useMemo(() => {
    if (!Array.isArray(professor.previous_positions)) return [];
    return professor.previous_positions
      .map((entry) => [entry.position, entry.institution, entry.timings].filter(Boolean).join(", "))
      .filter(Boolean);
  }, [professor.previous_positions]);

  const professorQualifications = useMemo(() => {
    return String(professor.qualifications || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }, [professor.qualifications]);

  if (loading) {
    return (
      <div className="py-12 bg-muted min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <ContentLoader message="Loading team details..." minHeightClass="min-h-[70vh]" />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-muted min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
          <img
            src="/banners/img7.jpg"
            alt="Team banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="relative z-10 flex flex-col justify-center h-full px-8">
            <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">Team</h1>
            <div className="text-section text-background font-semibold mb-1">Academic Excellence and Collaboration</div>
          </div>
        </div>

        <section className="flex flex-col md:flex-row items-center gap-8 bg-[#F5F7FA] rounded-2xl border border-[#e5e7eb] shadow-lg p-8 mb-10">
          <div className="md:w-1/3 w-full flex justify-center items-center">
            <img
              src={professor.image_url || "/banners/img9.jpg"}
              alt={professor.name}
              className="rounded-xl shadow-md object-cover w-48 h-56 md:w-56 md:h-64 border-4 border-[#fff]"
              loading="lazy"
            />
          </div>
          <div className="md:w-2/3 w-full flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0B1F3A] mb-2">{professor.name}</h2>
            {professor.position && (
              <div className="text-lg font-sans text-[#8C1515] font-semibold mb-1">{professor.position}</div>
            )}
            {professor.institution && <div className="text-base font-sans text-[#222] mb-2">{professor.institution}</div>}
            {professor.research_area && <div className="text-sm font-sans text-[#222] mb-2">{professor.research_area}</div>}
            {(professorPreviousPositions.length > 0 || professorQualifications.length > 0) && (
              <div className="text-sm font-sans text-[#222] mb-2">
                {professorPreviousPositions.length > 0 && (
                  <>
                    <b>Previous Positions:</b>
                    <div className="mt-1">
                      {professorPreviousPositions.map((entry, index) => (
                        <div key={`pp-${index}`}>{entry}</div>
                      ))}
                    </div>
                  </>
                )}
                {professorQualifications.length > 0 && (
                  <div>
                    {professorQualifications.map((entry, index) => (
                      <div key={`q-${index}`}>{entry}</div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {professor.bio && <div className="text-sm font-sans text-[#222] mb-2 whitespace-pre-line">{professor.bio}</div>}
            {professorEmails.length > 0 && (
              <div className="flex flex-col gap-1 mb-1">
                <span className="text-sm font-sans text-[#0B1F3A] font-semibold">Email:</span>
                {professorEmails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="text-[#8C1515] hover:underline text-sm">
                    {email}
                  </a>
                ))}
              </div>
            )}
            {professor.hometown && <div className="text-sm font-sans text-[#222] mb-2"><b>Hometown:</b> {professor.hometown}</div>}
            {professor.awards && <div className="text-sm font-sans text-[#222] mb-2 whitespace-pre-line"><b>Awards/Highlights:</b> {professor.awards}</div>}
            <div className="flex gap-4 mt-2 flex-wrap">
              {professor.scholar_link && (
                <a href={professor.scholar_link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold shadow hover:bg-[#8C1515] transition">
                  Google Scholar
                </a>
              )}
              {professor.researchgate_link && (
                <a href={professor.researchgate_link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold shadow hover:bg-[#8C1515] transition">
                  ResearchGate
                </a>
              )}
              {professor.profile_link && (
                <a href={professor.profile_link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border border-[#0B1F3A] text-[#0B1F3A] font-semibold hover:bg-[#0B1F3A] hover:text-white transition">
                  Profile Link
                </a>
              )}
            </div>
          </div>
        </section>

        {grouped.map(([role, entries]) => (
          <section key={role} className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6 text-[#8C1515]">{roleLabel(role)}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {entries.map((member) => (
                <div key={member.id} className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-4">
                  <div className="w-28 h-36 rounded-xl border-2 border-[#F5F7FA] overflow-hidden flex items-center justify-center bg-slate-50 flex-shrink-0">
                    {member.image_url ? (
                      <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <span className="text-xs text-slate-500 px-2 text-center">No image</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">{member.name}</h3>
                    {member.position && <div className="text-sm text-[#222]">{member.position}</div>}
                    {member.qualifications && <div className="text-sm text-[#222]">{member.qualifications}</div>}
                    {member.research_area && <div className="text-sm text-[#222]">Research Area: {member.research_area}</div>}
                    {member.email && <div className="text-sm text-[#222]">Email: {member.email}</div>}
                    {Array.isArray(member.emails) && member.emails.filter(Boolean).length > 0 && (
                      <div className="text-sm text-[#222]">Email: {member.emails.filter(Boolean).join(", ")}</div>
                    )}
                    {member.hometown && <div className="text-sm text-[#222]">Hometown: {member.hometown}</div>}
                    {member.profile_link && (
                      <a href={member.profile_link} target="_blank" rel="noopener noreferrer" className="text-sm text-[#8C1515] hover:underline">
                        View Profile
                      </a>
                    )}
                    {member.bio && <div className="text-sm text-[#222] whitespace-pre-line mt-1">{member.bio}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Team;
