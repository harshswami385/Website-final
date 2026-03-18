import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ResearchArea {
  id: string;
  title: string;
  summary: string;
  description: string;
}

interface ResearchCardProps {
  area: ResearchArea;
  compact?: boolean;
}

const ResearchCard = ({ area, compact = false }: ResearchCardProps) => (
  <Card className="border rounded-md shadow-none">
    <CardHeader className="pb-2">
      <CardTitle className="text-base font-serif font-semibold leading-snug">
        {area.title}
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {compact ? area.summary : area.description}
      </p>
    </CardContent>
  </Card>
);

export default ResearchCard;
