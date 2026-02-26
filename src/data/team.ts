export interface TeamMember {
  name: string;
  role: string;
  area?: string;
  email?: string;
  scholar?: string;
  researchGate?: string;
}

export const principalInvestigator: TeamMember = {
  name: "Prof. Chandra Sekhar Tiwary",
  role: "Principal Investigator",
  area: "Assistant Professor, Department of Metallurgical and Materials Engineering, IIT Kharagpur",
  email: "chandra.tiwary@metal.iitkgp.ac.in",
  scholar: "https://scholar.google.com/citations?user=EXAMPLE",
  researchGate: "https://www.researchgate.net/profile/Chandra-Sekhar-Tiwary",
};

export const postdocs: TeamMember[] = [
  {
    name: "Dr. Sreeram P R",
    role: "Postdoctoral Researcher",
    area: "2D Materials, Thermoelectrics",
  },
  {
    name: "Dr. Himanshu Singh",
    role: "Postdoctoral Researcher",
    area: "Additive Manufacturing",
  },
  {
    name: "Dr. Hema Bora",
    role: "Postdoctoral Researcher",
    area: "Biological Characterization",
  },
  {
    name: "Dr. Antony Joseph",
    role: "Postdoctoral Researcher",
    area: "Corrosion & 3D Printing",
  },
  {
    name: "Dr. Nirmal Kumar Katiyar",
    role: "Postdoctoral Researcher",
    area: "High Entropy Alloys",
  },
];

export const phdStudents: TeamMember[] = [
  { name: "Rahul Sharma", role: "PhD Student", area: "Porous Materials" },
  { name: "Priya Patel", role: "PhD Student", area: "2D Materials" },
  { name: "Amit Kumar", role: "PhD Student", area: "High Temperature Composites" },
  { name: "Sneha Gupta", role: "PhD Student", area: "Nanoparticle Synthesis" },
  { name: "Vikram Singh", role: "PhD Student", area: "Additive Manufacturing" },
  { name: "Ananya Das", role: "PhD Student", area: "Electronic Waste Recycling" },
];
