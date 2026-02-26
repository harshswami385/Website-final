import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, ExternalLink } from "lucide-react";

const About = () => {
  const positions = [
    "Assistant Professor, IIT Kharagpur (2018–Present)",
    "Assistant Professor, IIT Gandhinagar (2017–2018)",
    "Research Scientist, Rice University, Houston (2014–2017)",
    "Research Associate, IISc Bangalore",
  ];

  const education = [
    "PhD – Indian Institute of Science (IISc), Bangalore",
    "B.Tech – National Institute of Technology (NIT), Durgapur",
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">About</h1>

        <Card className="border rounded-md shadow-none mb-8">
          <CardContent className="py-6">
            <h2 className="text-xl font-serif font-bold mb-1">
              Prof. Chandra Sekhar Tiwary
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Principal Investigator · Nano-Engineering Research Group
            </p>
            <Separator className="mb-4" />

            <h3 className="text-sm font-semibold mb-2">Positions</h3>
            <ul className="text-sm text-muted-foreground space-y-1 mb-4">
              {positions.map((p, i) => (
                <li key={i}>• {p}</li>
              ))}
            </ul>

            <h3 className="text-sm font-semibold mb-2">Education</h3>
            <ul className="text-sm text-muted-foreground space-y-1 mb-4">
              {education.map((e, i) => (
                <li key={i}>• {e}</li>
              ))}
            </ul>

            <Separator className="mb-4" />

            <div className="flex flex-col gap-2 text-sm">
              <a
                href="mailto:chandra.tiwary@metal.iitkgp.ac.in"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Mail size={14} />
                chandra.tiwary@metal.iitkgp.ac.in
              </a>
              <a
                href="https://scholar.google.com/citations?user=EXAMPLE"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <ExternalLink size={14} />
                Google Scholar
              </a>
              <a
                href="https://www.researchgate.net/profile/Chandra-Sekhar-Tiwary"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <ExternalLink size={14} />
                ResearchGate
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
