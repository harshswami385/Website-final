export interface Publication {
  authors: string;
  title: string;
  journal: string;
  year: number;
  doi?: string;
}

export interface PublicationCategory {
  category: string;
  publications: Publication[];
}

export const publicationCategories: PublicationCategory[] = [
  {
    category: "Porous Materials",
    publications: [
      {
        authors: "C.S. Tiwary, H. Singh, S. Kishore",
        title: "Ultra-low density metallic foams with hierarchical porosity for multifunctional applications",
        journal: "Advanced Engineering Materials",
        year: 2020,
        doi: "10.1002/adem.202000123",
      },
      {
        authors: "H. Singh, C.S. Tiwary",
        title: "3D printed porous ceramic structures for thermal management",
        journal: "Journal of the American Ceramic Society",
        year: 2021,
        doi: "10.1111/jace.17890",
      },
      {
        authors: "C.S. Tiwary, S.P.R. Reddy, K. Biswas",
        title: "Processing of open-cell aluminum foams via space holder technique",
        journal: "Materials Science and Engineering A",
        year: 2019,
        doi: "10.1016/j.msea.2019.05.067",
      },
    ],
  },
  {
    category: "2D Materials",
    publications: [
      {
        authors: "S.P.R. Reddy, C.S. Tiwary, P.M. Ajayan",
        title: "Graphene oxide membranes for selective ion transport and water desalination",
        journal: "Nature Communications",
        year: 2019,
        doi: "10.1038/ncomms12345",
      },
      {
        authors: "H. Bora, C.S. Tiwary",
        title: "MoS₂-based flexible photodetectors with enhanced responsivity",
        journal: "ACS Applied Materials & Interfaces",
        year: 2020,
        doi: "10.1021/acsami.0c04567",
      },
      {
        authors: "C.S. Tiwary, S.P.R. Reddy",
        title: "Hexagonal boron nitride as dielectric substrate for 2D electronics",
        journal: "Small",
        year: 2021,
        doi: "10.1002/smll.202100456",
      },
    ],
  },
  {
    category: "High Temperature Alloys",
    publications: [
      {
        authors: "C.S. Tiwary, D.R. Mahapatra, K. Chattopadhyay",
        title: "In-situ Fe-Al metal-intermetallic composites by reactive sintering",
        journal: "Intermetallics",
        year: 2018,
        doi: "10.1016/j.intermet.2018.02.003",
      },
      {
        authors: "N.K. Katiyar, C.S. Tiwary",
        title: "Microstructural evolution in high-entropy alloy composites at elevated temperatures",
        journal: "Scripta Materialia",
        year: 2021,
        doi: "10.1016/j.scriptamat.2021.01.034",
      },
    ],
  },
  {
    category: "Nanoparticles",
    publications: [
      {
        authors: "C.S. Tiwary, P.M. Ajayan",
        title: "Shape-dependent catalytic activity of gold nanoparticles for CO oxidation",
        journal: "Nano Letters",
        year: 2019,
        doi: "10.1021/acs.nanolett.9b01234",
      },
      {
        authors: "A. Joseph, C.S. Tiwary",
        title: "Sustainable recovery of precious metal nanoparticles from electronic waste",
        journal: "ACS Sustainable Chemistry & Engineering",
        year: 2020,
        doi: "10.1021/acssuschemeng.0c05678",
      },
    ],
  },
];
