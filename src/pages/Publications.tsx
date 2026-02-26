import { Separator } from "@/components/ui/separator";
import { publicationCategories } from "@/data/publications";

const Publications = () => {
  return (
    <div className="py-12 bg-muted min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Banner image for Publications page */}
        <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
          <img
            src="/banners/publi.jpg"
            alt="Publications banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="relative z-10 flex flex-col justify-center h-full px-8">
            <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">Publication</h1>
            <div className="text-section text-background font-semibold mb-1">Updated list of publication</div>
          </div>
        </div>

        <div className="prose prose-lg max-w-6xl mx-auto bg-background p-8 rounded-lg border border-border shadow-sm">
          {/* Begin pasted publication text, with unwanted headings removed */}
          <div>
            <p><strong>Journal Publications</strong></p>
            <h3>2023</h3>

<p>[1] P. Kumbhakar, J.S. Jayan, A. Sreedevi Madhavikutty, P.R. Sreeram, A. Saritha, T. Ito, C.S. Tiwary, Prospective applications of two-dimensional materials beyond laboratory frontiers: A review, IScience. 26 (2023) 106671. 
<a href="https://doi.org/10.1016/j.isci.2023.106671" target="_blank">https://doi.org/10.1016/j.isci.2023.106671</a></p>

<p>[2] M. Das, R. Mishra, P. Das, S.K. Kashyap, S.K. Panda, R. Mitra, P.S. Owuor, A. Arora, C.S. Tiwary, Controlled directionality in 3D printing of graphite-reinforced polymer composite with enhanced mechanical properties, Compos. Sci. Technol. 235 (2023) 109955. 
<a href="https://doi.org/10.1016/j.compscitech.2023.109955" target="_blank">https://doi.org/10.1016/j.compscitech.2023.109955</a></p>

<p>[3] S.S. Mishra, S. Kumar, P. Kumbhakar, N.K. Katiyar, R. Tromer, C.F. Woellner, D.S. Galvao, C.S. Tiwary, M. Kumar, K. Biswas, Utilization of two-dimensional multicomponent Quasicrystal for NO2 gas detection, Mater. Chem. Phys. 298 (2023) 127449. 
<a href="https://doi.org/10.1016/j.matchemphys.2023.127449" target="_blank">https://doi.org/10.1016/j.matchemphys.2023.127449</a></p>

<p>[4] S. Kumar, R. Chaurasiya, S.S. Mishra, P. Kumbhakar, G. Meng, C.S. Tiwary, K. Biswas, M. Kumar, Nanocomposites of Quasicrystal Nanosheets and MoS2 Nanoflakes for NO2 Gas Sensors, ACS Appl. Nano Mater. 6 (2023) 5952–5962. 
<a href="https://doi.org/10.1021/acsanm.3c00346" target="_blank">https://doi.org/10.1021/acsanm.3c00346</a></p>

<p>[5] M. Das, A. Jana, R. Mishra, S. Maity, P. Maiti, S.K. Panda, R. Mitra, A. Arora, P.S. Owuor, C.S. Tiwary, 3D Printing of a Biocompatible Nanoink Derived from Waste Animal Bones, ACS Appl. Bio Mater. 6 (2023) 1566–1576. 
<a href="https://doi.org/10.1021/acsabm.2c01075" target="_blank">https://doi.org/10.1021/acsabm.2c01075</a></p>

<h3>2017</h3>

<p>[6] Kochat et al., Re-doping in 2D transition metal dichalcogenides as a new route to tailor structural phases and induced magnetism. Advanced Materials (2017). 
<a href="https://doi.org/10.1002/adma.201703754" target="_blank">DOI Link</a></p>

<p>[7] Susarla et al., Quaternary two-dimensional transition metal dichalcogenides (TMDs) with tunable bandgap. Advanced Materials (2017). 
<a href="https://doi.org/10.1002/adma.201702457" target="_blank">DOI Link</a></p>

<p>[8] Lightweight Hexagonal Boron Nitride Foam for CO2 Absorption. ACS Nano (2017). 
<a href="https://doi.org/10.1021/acsnano.7b03291" target="_blank">DOI Link</a></p>


<h3>2016</h3>

<p>[9] Mechano-chemical Stabilization of Three-dimensional Carbon Nanotube Aggregates. Carbon (2016). 
<a href="https://doi.org/10.1016/j.carbon.2016.08.085" target="_blank">DOI Link</a></p>

<p>[10] 3D Porous Graphene by Low-Temperature Plasma Welding for Bone Implants. Advanced Materials (2016).</p>

<p>[11] Indentation Tests Reveal Geometry-Regulated Stiffening of Nanotube Junctions. Nano Letters (2015).</p>


            
           
            <p><strong>Patents</strong></p>
            <p>1. Chandrasekhar Tiwary, Sanjay Kashyap, Olu Emmanuel Femi, Dipankar Banerjee, Kamanio Chattopadhyay: Nickel-aluminium-zirconium alloys. Ref. No: US 20150292062 A, Year: 06/2012</p>
            <p>2. In-situ composite using 2D materials, H. Ribeiro, C. S. Tiwary, M. Ajayan, O. Ihab, N. Chopra (SABIC). Provisional filled</p>
            <p>3. N- doped Graphene QD for thermal catalysis, J. Wu, C. S. Tiwary, M. Ajayan, O. Ihab, N. Chopra (SABIC). Provisional filled</p>
            <p>4. Cryo-treatment for QDs. Wu, C. S. Tiwary, P. M. Ajayan, O. Ihab, N. Chopra (SABIC). Provisional filled</p>
            <p>5. Solid-liquid polymer as adhesive, A. Chipara, C. S. Tiwary, P. M. Ajayan, Provisional filled</p>
            <p>6. Room temperature sintering of graphene using mechanochemistry. M. Kabbani, C. S. Tiwary, P. M. Ajayan. Provisional filled</p>
            <p>7. Crosslinking of egg white. P. Owuor, C. S. Tiwary, P. M. Ajayan, Provisional filled.</p>
            <p><strong>Patent and commercialization</strong></p>
            <p>1. Development of Cryomill for bulk processing and manufacturing of suspending metallic and alloy Nanoparticle: Inventors: C. S. Tiwary, K. Chattopadhyay, (Commercialized by Tau Instruments, India)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publications;
