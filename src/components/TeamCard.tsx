import { Card, CardContent } from "@/components/ui/card";
import type { TeamMember } from "@/data/team";
import { Mail } from "lucide-react";

interface TeamCardProps {
  member: TeamMember;
  large?: boolean;
}

const TeamCard = ({ member, large = false }: TeamCardProps) => (
  <Card className={`border rounded-md shadow-none ${large ? "bg-muted/50" : ""}`}>
    <CardContent className={large ? "py-6" : "py-4"}>
      <h3 className={`font-serif font-semibold ${large ? "text-lg" : "text-sm"}`}>
        {member.name}
      </h3>
      <p className="text-sm text-muted-foreground mt-1">{member.role}</p>
      {member.area && (
        <p className="text-sm text-muted-foreground">{member.area}</p>
      )}
      {member.email && (
        <a
          href={`mailto:${member.email}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mt-2"
        >
          <Mail size={14} />
          {member.email}
        </a>
      )}
      {(member.scholar || member.researchGate) && (
        <div className="flex gap-4 mt-2 text-sm">
          {member.scholar && (
            <a
              href={member.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
            >
              Google Scholar
            </a>
          )}
          {member.researchGate && (
            <a
              href={member.researchGate}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
            >
              ResearchGate
            </a>
          )}
        </div>
      )}
    </CardContent>
  </Card>
);

export default TeamCard;
