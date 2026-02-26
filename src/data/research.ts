export interface ResearchArea {
  id: string;
  title: string;
  summary: string;
  description: string;
  publications: string[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: "porous-materials",
    title: "Development of Porous and Ultra-Low Density Materials",
    summary:
      "Our group focuses on the synthesis, characterization, and applications of porous materials with ultra-low density. These materials find applications in energy storage, catalysis, filtration, and biomedical engineering.",
    description:
      "We develop novel synthesis routes for creating porous architectures with controlled porosity at multiple length scales. Our work spans metallic foams, ceramic lattices, and polymer-derived porous structures. Key focus areas include understanding the relationship between processing parameters and resultant pore morphology, mechanical behavior of cellular solids, and functional applications in energy and environment sectors.",
    publications: [
      "Tiwary et al., 'Ultra-low density porous metallic foams via powder metallurgy,' Advanced Engineering Materials, 2020.",
      "Singh et al., 'Hierarchical porous ceramics for thermal insulation,' Journal of the American Ceramic Society, 2021.",
    ],
  },
  {
    id: "2d-materials",
    title: "Two-Dimensional Materials for Environment, Electronics and Energy",
    summary:
      "Research on 2D materials including graphene, MoS₂, and h-BN for applications in environmental remediation, electronic devices, and energy harvesting and storage.",
    description:
      "Two-dimensional materials offer extraordinary properties owing to their atomic-scale thickness and large surface area. Our group investigates the synthesis of high-quality 2D materials through chemical vapor deposition and liquid-phase exfoliation. We explore their applications in water purification membranes, flexible electronics, supercapacitors, and electrocatalysis for hydrogen evolution.",
    publications: [
      "Tiwary et al., 'Graphene oxide membranes for water desalination,' Nature Communications, 2019.",
      "Bora et al., 'MoS₂-based flexible photodetectors,' ACS Applied Materials & Interfaces, 2020.",
    ],
  },
  {
    id: "high-temp-composites",
    title: "Metal-Intermetallic High Temperature In-Situ Composites",
    summary:
      "Development and characterization of metal-intermetallic composites for high-temperature structural applications in aerospace and energy sectors.",
    description:
      "High-temperature structural applications demand materials that combine strength, ductility, and oxidation resistance. Our research focuses on in-situ processing of metal-intermetallic composites, particularly in Fe-Al, Ni-Al, and Ti-Al systems. We investigate microstructural evolution during reactive sintering, mechanical properties at elevated temperatures, and oxidation behavior.",
    publications: [
      "Tiwary et al., 'In-situ Fe-Al composites by reactive sintering,' Intermetallics, 2018.",
      "Katiyar et al., 'High-entropy alloy composites for elevated temperature applications,' Scripta Materialia, 2021.",
    ],
  },
  {
    id: "nanoparticles",
    title: "Structure-Property Correlation of Nanoparticles",
    summary:
      "Fundamental studies on the relationship between structure, morphology, and functional properties of nanoparticles for catalytic, electronic, and biomedical applications.",
    description:
      "Understanding the structure-property relationships in nanoparticles is crucial for designing materials with targeted functionalities. Our group employs advanced characterization techniques including high-resolution TEM, XPS, and in-situ measurements to correlate nanoparticle structure with catalytic activity, optical properties, and biological interactions. We also explore sustainable recovery of nanoparticles from electronic waste.",
    publications: [
      "Tiwary et al., 'Shape-dependent catalytic activity of gold nanoparticles,' Nano Letters, 2019.",
      "Joseph et al., 'Recovery of precious metal nanoparticles from e-waste,' ACS Sustainable Chemistry & Engineering, 2020.",
    ],
  },
];
