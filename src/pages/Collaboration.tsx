import { Separator } from "@/components/ui/separator";

const international = [
  {
    name: "Prof. P. M. Ajayan",
    affiliation: "Professor of Materials Science and NanoEngineering, Rice University",
    link: "https://profiles.rice.edu/faculty/ajayan"
  },
  {
    name: "Prof. Jun Lou",
    affiliation: "Department of Materials Science and NanoEngineering, Rice University",
    link: "https://profiles.rice.edu/faculty/jun-lou"
  },
  {
    name: "Prof. Boris Yakobson",
    affiliation: "Professor of Materials Science & NanoEngineering, and of Chemistry, Rice University",
    link: "https://profiles.rice.edu/faculty/boris-yakobson"
  },
  {
    name: "Prof. Douglas S. Galvão",
    affiliation: "State University of Campinas",
    link: "https://www.unicamp.br/unicamp/"
  },
  {
    name: "Prof. Jingjie Wu",
    affiliation: "University of Cincinnati",
    link: "https://ceas.uc.edu/about/our-people/departments/chemical-biomedical-engineering/faculty-staff/jingjie-wu.html"
  },
  {
    name: "Dr. Sanjit Bhowmick",
    affiliation: "Hysitron, Inc.",
    link: "https://www.hysitron.com/"
  },
  {
    name: "Prof. Krisztian Kordas",
    affiliation: "U. of Oulu",
    link: "https://www.oulu.fi/en/researchers/krisztian-kordas"
  },
  {
    name: "Prof. Mircea Chipara",
    affiliation: "The University of Texas Rio Grande Valley",
    link: "https://www.utrgv.edu/en-us/directory/employee-directory/index.htm?profile=mircea.chipara"
  },
  {
    name: "Dr. Nitin Chopra",
    affiliation: "SABIC, Houston",
    link: "https://www.sabic.com/en"
  },
  {
    name: "Dr. Juan-Carlos Idrobo",
    affiliation: "Oak Ridge National Laboratory",
    link: "https://www.ornl.gov/staff-profile/juan-carlos-idrobo"
  },
  {
    name: "Dr. Ajit K. Roy",
    affiliation: "Air Force Research Laboratory",
    link: "https://www.afrl.af.mil/"
  },
  {
    name: "Dr. Jordan Adam Hachtel",
    affiliation: "Oak Ridge National Laboratory",
    link: "https://www.ornl.gov/staff-profile/jordan-adam-hachtel"
  },
  {
    name: "Prof. Leonardo Dantas Machado",
    affiliation: "Unicamp, Brazil",
    link: "https://www.unicamp.br/unicamp/"
  },
  {
    name: "Dr. Sehmus Ozden",
    affiliation: "Los Alamos National Laboratory, Materials Physics and Application Division",
    link: "https://www.lanl.gov/"
  },
  {
    name: "Prof. Pedro Alves da Silva Autreto",
    affiliation: "University of Campinas",
    link: "https://www.unicamp.br/unicamp/"
  },
  {
    name: "Prof. Bingqing Wei",
    affiliation: "University of Delaware",
    link: "https://www.udel.edu/"
  },
  {
    name: "Prof. Prabir Patra",
    affiliation: "University of Bridgeport",
    link: "https://www.bridgeport.edu/academics/schools-colleges/school-engineering/faculty/prabir-patra"
  },
  {
    name: "Prof. Femi Olu",
    affiliation: "JIT, Ethiopia",
    link: "https://www.ju.edu.et/"
  },
  {
    name: "Prof. Yan Wang",
    affiliation: "Hefei University of Technology, Hefei 230009, China",
    link: "https://en.hfut.edu.cn/"
  },
  {
    name: "Prof. Jairo J. Pedrotti",
    affiliation: "MackGraphe, Brazil",
    link: "https://www.mackenzie.br/en/university/structure/research-centers/mackgraphe"
  },
  {
    name: "Prof. Priya Vashishta, Prof. Rajiv Kalia",
    affiliation: "USC",
    link: "https://viterbischool.usc.edu/"
  },
  {
    name: "Prof. Pradeep Sharma",
    affiliation: "UH",
    link: "https://www.egr.uh.edu/faculty/sharma"
  }
];

const national = [
  {
    name: "Prof. Kamanio Chattopadhyay",
    affiliation: "Indian Institute of Science",
    link: "https://iisc.ac.in/"
  },
  {
    name: "Prof. Dipankar Banerjee",
    affiliation: "Indian Institute of Science",
    link: "https://iisc.ac.in/"
  },
  {
    name: "Prof. D Roy Mahapatra",
    affiliation: "Indian Institute of Science",
    link: "https://iisc.ac.in/"
  },
  {
    name: "Prof. Pradeep T",
    affiliation: "Professor of Chemistry, Indian Institute of Technology Madras, Chennai",
    link: "https://www.iitm.ac.in/"
  },
  {
    name: "Prof. Abhishek Singh",
    affiliation: "Associate Professor, Materials Research Centre, IISc Bangalore",
    link: "https://iisc.ac.in/"
  },
  {
    name: "Prof. Pathik Kumbhakar",
    affiliation: "Professor of Dept. of Physics, National Institute of Technology Durgapur",
    link: "https://nitdgp.ac.in/"
  },
  {
    name: "Prof. Krishanu Biswas",
    affiliation: "Indian Institute of Technology Kanpur",
    link: "https://www.iitk.ac.in/"
  },
  {
    name: "Dr. Tharangattu Narayanan Narayanan",
    affiliation: "Tata Institute of Fundamental Research – Hyderabad",
    link: "https://www.tifrh.res.in/"
  },
  {
    name: "Prof. M R Anantharaman",
    affiliation: "CUSAT",
    link: "https://www.cusat.ac.in/"
  },
  {
    name: "Dr. Dibyendu Charckobarty",
    affiliation: "ARCI, Hyderabad",
    link: "https://www.arci.res.in/"
  },
  {
    name: "Prof. Partha Pratim Chattopadhyay",
    affiliation: "Professor, Department of Metallurgy and Materials Engineering, Bengal Engineering and Science University",
    link: "https://www.iiests.ac.in/"
  },
  {
    name: "Prof. V .Sajith",
    affiliation: "Abhay Raj Singh Gautam, Amit Arora, Materials Science and Engineering, Mithun Radhakrishna, Chemical Engineering, Sudhanshu Sharma, Chemistry, Ravi Sastri Ayyagari, Mechanical Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/"
  },
  {
    name: "Prof. Jayanta Bhattacharya",
    affiliation: "Mining Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/MI"
  },
  {
    name: "Prof. Ashok Kumar Gupta",
    affiliation: "Civil Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/CE"
  },
  {
    name: "Prof. Basudev Lahiri",
    affiliation: "Electronics and Electrical Communication Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/EC"
  },
  {
    name: "Prof. Chirodeep Bakli",
    affiliation: "Energy Science and Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/ES"
  },
  {
    name: "Prof. Amreesh Chandra",
    affiliation: "Physics, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/PH"
  },
  {
    name: "Prof. Rintu Banerjee",
    affiliation: "Agricultural and Food Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/AG"
  },
  {
    name: "Prof. Pranab Kumar Dutta",
    affiliation: "Electrical Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/EE"
  },
  {
    name: "Prof. Santanu Dhara",
    affiliation: "School of Medical Science and Technology, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/MM"
  },
  {
    name: "Prof. Suman Chakraborty",
    affiliation: "Mechanical Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/ME"
  },
  {
    name: "Prof. Tarun Kumar Kundu",
    affiliation: "Metallurgical and Materials Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/MM"
  },
  {
    name: "Prof. Indranil Manna",
    affiliation: "Metallurgical and Materials Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/MM"
  },
  {
    name: "Prof. Manas Paliwal",
    affiliation: "Metallurgical and Materials Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/MM"
  },
  {
    name: "Prof. Brajesh Dubey",
    affiliation: "Civil Engineering, IIT Kharagpur",
    link: "https://www.iitkgp.ac.in/department/CE"
  }
];

const Collaboration = () => (
  <div className="py-12 bg-muted min-h-screen">
    <div className="container mx-auto px-4 max-w-6xl">
      {/* Banner image for Collaboration page */}
      <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
        <img
          src="/banners/collab.jpg"
          alt="Collaboration banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="relative z-10 flex flex-col justify-center h-full px-8">
          <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">Research Collaboration</h1>
          <div className="text-section text-background font-semibold mb-1">International & National Partners</div>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-section font-serif font-bold mb-6 text-primary">International Collaborators</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {international.map((collab, i) => (
            <div key={i} className="bg-background border border-border rounded-lg p-6 shadow-sm">
              <div className="font-serif font-semibold text-lg mb-1 text-accent">{collab.name}</div>
              <div className="text-sm text-muted-foreground mb-2">{collab.affiliation}</div>
              <a href={collab.link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4 hover:text-accent">View Profile</a>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-10" />

      <section>
        <h2 className="text-section font-serif font-bold mb-6 text-primary">National Collaborators</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {national.map((collab, i) => (
            <div key={i} className="bg-background border border-border rounded-lg p-6 shadow-sm">
              <div className="font-serif font-semibold text-lg mb-1 text-accent">{collab.name}</div>
              <div className="text-sm text-muted-foreground mb-2">{collab.affiliation}</div>
              <a href={collab.link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4 hover:text-accent">View Profile</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export default Collaboration;
