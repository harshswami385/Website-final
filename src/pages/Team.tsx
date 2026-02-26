import { Separator } from "@/components/ui/separator";
import { principalInvestigator, postdocs, phdStudents } from "@/data/team";
import TeamCard from "@/components/TeamCard";

const Team = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Team</h1>

        <h2 className="text-lg font-serif font-bold mb-4">Principal Investigator</h2>
        <TeamCard member={principalInvestigator} large />

        <Separator className="my-8" />

        <h2 className="text-lg font-serif font-bold mb-4">Postdoctoral Researchers</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {postdocs.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>

        <Separator className="my-8" />

        <h2 className="text-lg font-serif font-bold mb-4">PhD Students</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {phdStudents.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
