
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

const researchSections = [
  {
    id: "porous-materials",
    title: "Development of Porous and Ultra-Low Density Materials",
    image: "/banners/r1.jpg",
    imageAlt: "Porous and Ultra-Low Density Materials",
    banner: "/banners/r1.jpg",
    anchor: "#porous-materials",
    content: (
      <>
        <p className="mb-4">Materials with low density and high strength are demand for energy efficient and high speed automotive, aerospace, electronic and biomedical applications. Utilizing energy efficient bottom-up synthesis approach, we explore different methods to interconnect nanomaterials such as carbon nanotube, graphene, silicon carbide, ceramic/metal nanoparticles and boron nitride etc.</p>
        <p className="mb-4">Such approach results in highly porous materials with ultra-density (lower than 1g/cc) with a reasonable strength.</p>
        <ul className="mb-4 list-disc list-inside text-accent">
          <li>Graphene-based foam (Advanced Materials)</li>
          <li>3D foam made using 2D graphene and hBN (Nature Communications)</li>
        </ul>
      </>
    ),
    publications: [
      // 1–19, full list, verbatim
      "1. S. Owuor, O. K. Park, C. F. Woellner, A. S. Jalilov, S. Susarla, J. Joyner, S. Ozden, l. duy, R. V. Salvatierra, R. Vajtai, J. M. Tour, J. Lou, D. S. Galvao, C. S. Tiwary*, P. M. Ajayan: Lightweight Hexagonal Boron Nitride Foam for CO2 Absorption. ACS Nano 08/2017, DOI:10.1021/acsnano.7b03291.",
      "2. H. C. Hart, R. Koizumi, J. T. Hamel, P. S. Owuor, Y. Ito, S. Ozden, S. Bhowmick, S. A. S. Amanulla, T. Tsafack, K. Keyshar, R. Mital, J. Hurst, R. Vajtai, C. S. Tiwary*, P. M. Ajayan: Velcro®-Inspired SiC Fuzzy Fibers for Aerospace Applications. ACS Applied Materials & Interfaces 03/2017;, DOI:10.1021/acsami.7b01378.",
      "3. K. Park, C. S. Tiwary*, Y. Yang, S. Bhowmick S. Vinod, Q. Zhang, V. L. Colvin, S. A. Syed Asif, R. Vajtai, E. S. Penev, B. I. Yakobson, P. M. Ajayan: Magnetic Field Controlled Graphene oxide-based Origami with Enhanced Surface Area and Mechanical Properties. Nanoscale 04/2017; 9(21)., DOI:10.1039/C7NR01054K.",
      "4. S. Owuor, T. Tsafack, H. Y. Hwang, O. K. Park, S. Ozden, S. Bhowmick, S. A. S. Amanulla, R. Vajtai, J. Lou, C. S. Tiwary*, P. M. Ajayan: Role of Atomic Layer Functionalization in Building Scalable Bottom-Up Assembly of Ultra-Low Density Multifunctional Three-Dimensional Nanostructures. ACS Nano 12/2016; 11(1)., DOI:10.1021/acsnano.6b07249.",
      "5. S. Owuor, C. F. Woellner, T. Li, S. Vinod, S. Ozden, S. Kosolwattana, S. Bhowmick, L. X. Duy, R. V. Salvatierra, B. Wei, S. A. Syed Asif, J. M. Tour, R. Vajtai, J. Lou, D. S. Galvão, C. S. Tiwary*, P. M. Ajayan: High Toughness in Ultra-low Density Graphene Oxide Foam. Advanced Materials Interfaces 02/2017;, DOI:10.1002/admi.201700030.",
      "6. Koizumi, A. H. C. Hart, G. Brunetto, S. Bhowmick, P. S. Owuor, J. T. Hamel, A. X. Gentles, S. Ozden, J. Lou, R. Vajtai, S. A. S. Asif, D. S. Galvão, C. S. Tiwary*, P. M. Ajayan: Mechano-chemical Stabilization of Three-dimensional Carbon Nanotube Aggregates. Carbon 08/2016; 110. DOI:10.1016/j.carbon.2016.08.085.",
      "7. Chakravarty, C. S. Tiwary*, C. F. Woellner, S. Radhakrishnan, S. Vinod, S. Ozden, P. A. S. Autreto, S. Bhowmick, S. Asif, S. A. Mani, D. S. Galvao, P. M. Ajayan: 3D Porous Graphene by Low-Temperature Plasma Welding for Bone Implants. Advanced Materials 07/2016.",
      "8. Ozden, G. Brunetto, N. S. Karthiselva, D. S. Galvão, A. Roy, S. R. Bakshi, C. S. Tiwary*, P. M. Ajayan: Controlled 3D Carbon Nanotube Structures by Plasma Welding. Advanced Materials Interfaces 02/2016; DOI:10.1002/admi.201500755.",
      "9. Vinod, C. S. Tiwary*, L. D. Machado, S. Ozden, J. Cho, P. Shaw, R. Vajtai, D. S. Galvao, P. M. Ajayan: Strain Rate Dependent Shear Plasticity in Graphite Oxide. Nano Letters 01/2016; 16(2). DOI:10.1021/acs.nanolett.5b04346.",
      "10. Ozden, Y. Yang, C. S. Tiwary*, S. Bhowmick, S. Asif, E. S. Penev, B. I. Yakobson, P. M. Ajayan: Indentation Tests Reveal Geometry-Regulated Stiffening of Nanotube Junctions. Nano Letters 11/2015; 16(1). DOI:10.1021/acs.nanolett.5b03607.",
      "11. Gautam, C. S. Tiwary*, S. Jose, G. Bruneto, S. Ozden, S. Vinod, P. Raghavan, S. Biradar, D. S. Galvao, P. M. Ajayan: Synthesis of Low Density, Carbon Doped Porous Hexagonal Boron Nitride Solids. ACS Nano 11/2015; 9(12). DOI:10.1021/acsnano.5b05847.",
      "12. Kabbani, A. T. Kabbani, C. S. Tiwary, P. A.S. Autreto, G. Brunetto, A. Som, K. Krishnadas, S. Ozden, K. Hackenberg, Y. Gong, R. Vajtai, D. S. Galvao: Ambient solid-state mechano-chemical reactions between functionalized carbon nanotubes. Nature Communications 04/2015; 6. DOI:10.1038/ncomms8291.",
      "13. Ozden, C. S. Tiwary, A. H. C. Hart, A. C. Chipara, M. T. F. Rodrigues, J. T. Tijerina, R. R. Aburto, R. Vajtai, P. M. Ajayan: Density Variant Carbon Nanotube Interconnected Solids. Advanced Materials 12/2014; 27(11). DOI:10.1002/adma.201404995.",
      "14. Vinod, C. S. Tiwary*, P. A. S. Autreto, J. T. Tijerina, S. Ozden, A. C. Chipara, R. Vajtai, D. S. Galvao, T. N. Narayanan, P. M. Ajayan: Low-density three-dimensional foam using self-reinforced hybrid two-dimensional atomic layers. Nature Communications 07/2014; 5. DOI:10.1038/ncomms5541.",
      "15. Sridhar, C. S. Tiwary, S. Vinod, J. J. T. Tijerina, S. Sridhar, K. Kalaga, B. Sirota, A. H. C. Hart, S. Ozden, R. K. Sinha, R. Vajtai, W. Choi, K. Kordás, P. M. Ajayan: Field Emission with Ultra-Low Turn-On Voltage from Metal Decorated Carbon Nanotubes. ACS Nano 07/2014; 8(8). DOI:10.1021/nn500921s.",
      "16. Ş. Özden, P. A. S. Autreto, S. Tiwary*, S. Khatiwada, L. Machado, D. S. Galvao, R. Vajtai, E. V. Barrera, P. M. Ajayan: Unzipping Carbon Nanotubes at High Impact. Nano Letters 06/2014; 14(7). DOI:10.1021/nl501753n.",
      "17. Sridhar, L. Ge, C. S. Tiwary, A. C. Hart, S. Ozden, K. Kalaga, S. Lei, S. V. Sridhar, R. K. Sinha, H. Harsh, K. Kordas, P. M. Ajayan, R. Vajtai: Enhanced Field Emission Properties from CNT Arrays Synthesized on Inconel Superalloy. ACS Applied Materials & Interfaces 01/2014; 6(3). DOI:10.1021/am405026y.",
      "18. Chakravarty, C. S. Tiwary*, L. D. Machado, G. Brunetto, S. Vinod, R. M. Yadav, D. S. Galvao, S. V. Joshi, G. Sundararajan, P. M. Ajayan: Zirconia‐Nanoparticle‐Reinforced Morphology‐Engineered Graphene‐Based Foams. Advanced Materials 07/2015; 27(31). DOI:10.1002/adma.201502409.",
      "19. Vinod, C. S. Tiwary*, L. D. Machado, S. Ozden, R. Vajtai, D. S. Galvao, P. M. Ajayan: Synthesis of Ultralow Density 3D Graphene-CNT Foams Using a Two-Step Method. Nanoscale 08/2016; 8(35). DOI:10.1039/C6NR04252J.",
    ],
  },
  // ...existing code...
];

const Research = () => {
  return (
    <div className="bg-[#FAFAFA] text-[#222222] font-sans">
      <section className="relative w-full min-h-[320px] flex items-center justify-center bg-gradient-to-b from-[#FAFAFA] to-[#f3f3f3] overflow-hidden">
        <img src="/banners/r1.jpg" alt="Research Areas Banner" className="absolute inset-0 w-full h-full object-cover object-center opacity-40" style={{zIndex:1}} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] to-transparent" style={{zIndex:2}} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 tracking-tight" style={{color:'#7A1F1F',textShadow:'0 2px 16px #fff8'}}>Research Areas</h1>
          <p className="text-lg md:text-xl font-light text-[#222222] max-w-2xl mx-auto">Nano-Engineering Research Group explores the frontiers of advanced materials, nanostructures, and bio-inspired systems for next-generation applications in energy, environment, electronics, and society.</p>
        </div>
      </section>
      <nav className="sticky top-0 z-20 bg-[#FAFAFA] border-b border-[#ececec] shadow-sm py-2 px-4 flex gap-6 justify-center text-base font-serif" style={{backdropFilter:'blur(4px)'}}>
        <a href="#porous-materials" className="hover:text-[#7A1F1F] transition-colors">Porous & Ultra-Low Density</a>
        <a href="#2d-materials" className="hover:text-[#7A1F1F] transition-colors">2D Materials & Composites</a>
        <a href="#high-temp-composites" className="hover:text-[#7A1F1F] transition-colors">High Temp Composites</a>
        <a href="#nanoparticles" className="hover:text-[#7A1F1F] transition-colors">Nanoparticles</a>
        <a href="#bio-inspired" className="hover:text-[#7A1F1F] transition-colors">Bio-Inspired & 3D Printing</a>
      </nav>
      <main className="max-w-5xl mx-auto px-4 py-12 space-y-24">
        {/* Section 1: Porous and Ultra-Low Density Materials */}
        <section id="porous-materials" className="flex flex-col md:flex-row items-center gap-10 py-12 group">
          <div className="md:w-1/2 w-full relative">
            <img src="/banners/r1.jpg" alt="Porous Materials" className="rounded-2xl shadow-lg border border-[#ececec] object-cover w-full h-[340px] md:h-[420px]" style={{objectPosition:'center'}} />
          </div>
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#7A1F1F] parallax-header">Development of Porous and Ultra-Low Density Materials</h2>
            <div className="text-lg leading-relaxed mb-4">
              Materials with low density and high strength are demand for energy efficient and high speed automotive, aerospace, electronic and biomedical applications. Utilizing energy efficient bottom-up synthesis approach, we explore different methods to interconnect nanomaterials such as carbon nanotube, graphene, silicon carbide, ceramic/metal nanoparticles and boron nitride etc.<br/><br/>
              Such approach results in highly porous materials with ultra-density (lower than 1g/cc) with a reasonable strength.
            </div>
            <ul className="mb-4 list-disc list-inside text-[#7A1F1F]">
              <li>Graphene-based foam (Advanced Materials)</li>
              <li>3D foam made using 2D graphene and hBN (Nature Communications)</li>
            </ul>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="publications-porous">
                <AccordionTrigger className="text-lg font-semibold text-[#7A1F1F]">Selected Publications</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal list-inside space-y-2 text-base">
                    {/* ...full 1–19 publication list as above... */}
                    <li>S. Owuor, O. K. Park, C. F. Woellner, A. S. Jalilov, S. Susarla, J. Joyner, S. Ozden, l. duy, R. V. Salvatierra, R. Vajtai, J. M. Tour, J. Lou, D. S. Galvao, C. S. Tiwary*, P. M. Ajayan: Lightweight Hexagonal Boron Nitride Foam for CO2 Absorption. <i>ACS Nano</i> 08/2017, <b>DOI:</b>10.1021/acsnano.7b03291.</li>
                    <li>H. C. Hart, R. Koizumi, J. T. Hamel, P. S. Owuor, Y. Ito, S. Ozden, S. Bhowmick, S. A. S. Amanulla, T. Tsafack, K. Keyshar, R. Mital, J. Hurst, R. Vajtai, C. S. Tiwary*, P. M. Ajayan: Velcro®-Inspired SiC Fuzzy Fibers for Aerospace Applications. <i>ACS Applied Materials & Interfaces</i> 03/2017;, <b>DOI:</b>10.1021/acsami.7b01378.</li>
                    <li>K. Park, C. S. Tiwary*, Y. Yang, S. Bhowmick S. Vinod, Q. Zhang, V. L. Colvin, S. A. Syed Asif, R. Vajtai, E. S. Penev, B. I. Yakobson, P. M. Ajayan: Magnetic Field Controlled Graphene oxide-based Origami with Enhanced Surface Area and Mechanical Properties. <i>Nanoscale</i> 04/2017; 9(21)., <b>DOI:</b>10.1039/C7NR01054K.</li>
                    <li>S. Owuor, T. Tsafack, H. Y. Hwang, O. K. Park, S. Ozden, S. Bhowmick, S. A. S. Amanulla, R. Vajtai, J. Lou, C. S. Tiwary*, P. M. Ajayan: Role of Atomic Layer Functionalization in Building Scalable Bottom-Up Assembly of Ultra-Low Density Multifunctional Three-Dimensional Nanostructures. <i>ACS Nano</i> 12/2016; 11(1)., <b>DOI:</b>10.1021/acsnano.6b07249.</li>
                    <li>S. Owuor, C. F. Woellner, T. Li, S. Vinod, S. Ozden, S. Kosolwattana, S. Bhowmick, L. X. Duy, R. V. Salvatierra, B. Wei, S. A. Syed Asif, J. M. Tour, R. Vajtai, J. Lou, D. S. Galvão, C. S. Tiwary*, P. M. Ajayan: High Toughness in Ultra-low Density Graphene Oxide Foam. <i>Advanced Materials Interfaces</i> 02/2017;, <b>DOI:</b>10.1002/admi.201700030.</li>
                    <li>Koizumi, A. H. C. Hart, G. Brunetto, S. Bhowmick, P. S. Owuor, J. T. Hamel, A. X. Gentles, S. Ozden, J. Lou, R. Vajtai, S. A. S. Asif, D. S. Galvão, C. S. Tiwary*, P. M. Ajayan: Mechano-chemical Stabilization of Three-dimensional Carbon Nanotube Aggregates. <i>Carbon</i> 08/2016; 110. <b>DOI:</b>10.1016/j.carbon.2016.08.085.</li>
                    <li>Chakravarty, C. S. Tiwary*, C. F. Woellner, S. Radhakrishnan, S. Vinod, S. Ozden, P. A. S. Autreto, S. Bhowmick, S. Asif, S. A. Mani, D. S. Galvao, P. M. Ajayan: 3D Porous Graphene by Low-Temperature Plasma Welding for Bone Implants. <i>Advanced Materials</i> 07/2016.</li>
                    <li>Ozden, G. Brunetto, N. S. Karthiselva, D. S. Galvão, A. Roy, S. R. Bakshi, C. S. Tiwary*, P. M. Ajayan: Controlled 3D Carbon Nanotube Structures by Plasma Welding. <i>Advanced Materials Interfaces</i> 02/2016; <b>DOI:</b>10.1002/admi.201500755.</li>
                    <li>Vinod, C. S. Tiwary*, L. D. Machado, S. Ozden, J. Cho, P. Shaw, R. Vajtai, D. S. Galvao, P. M. Ajayan: Strain Rate Dependent Shear Plasticity in Graphite Oxide. <i>Nano Letters</i> 01/2016; 16(2). <b>DOI:</b>10.1021/acs.nanolett.5b04346.</li>
                    <li>Ozden, Y. Yang, C. S. Tiwary*, S. Bhowmick, S. Asif, E. S. Penev, B. I. Yakobson, P. M. Ajayan: Indentation Tests Reveal Geometry-Regulated Stiffening of Nanotube Junctions. <i>Nano Letters</i> 11/2015; 16(1). <b>DOI:</b>10.1021/acs.nanolett.5b03607.</li>
                    <li>Gautam, C. S. Tiwary*, S. Jose, G. Bruneto, S. Ozden, S. Vinod, P. Raghavan, S. Biradar, D. S. Galvao, P. M. Ajayan: Synthesis of Low Density, Carbon Doped Porous Hexagonal Boron Nitride Solids. <i>ACS Nano</i> 11/2015; 9(12). <b>DOI:</b>10.1021/acsnano.5b05847.</li>
                    <li>Kabbani, A. T. Kabbani, C. S. Tiwary, P. A.S. Autreto, G. Brunetto, A. Som, K. Krishnadas, S. Ozden, K. Hackenberg, Y. Gong, R. Vajtai, D. S. Galvao: Ambient solid-state mechano-chemical reactions between functionalized carbon nanotubes. <i>Nature Communications</i> 04/2015; 6. <b>DOI:</b>10.1038/ncomms8291.</li>
                    <li>Ozden, C. S. Tiwary, A. H. C. Hart, A. C. Chipara, M. T. F. Rodrigues, J. T. Tijerina, R. R. Aburto, R. Vajtai, P. M. Ajayan: Density Variant Carbon Nanotube Interconnected Solids. <i>Advanced Materials</i> 12/2014; 27(11). <b>DOI:</b>10.1002/adma.201404995.</li>
                    <li>Vinod, C. S. Tiwary*, P. A. S. Autreto, J. T. Tijerina, S. Ozden, A. C. Chipara, R. Vajtai, D. S. Galvao, T. N. Narayanan, P. M. Ajayan: Low-density three-dimensional foam using self-reinforced hybrid two-dimensional atomic layers. <i>Nature Communications</i> 07/2014; 5. <b>DOI:</b>10.1038/ncomms5541.</li>
                    <li>Sridhar, C. S. Tiwary, S. Vinod, J. J. T. Tijerina, S. Sridhar, K. Kalaga, B. Sirota, A. H. C. Hart, S. Ozden, R. K. Sinha, R. Vajtai, W. Choi, K. Kordás, P. M. Ajayan: Field Emission with Ultra-Low Turn-On Voltage from Metal Decorated Carbon Nanotubes. <i>ACS Nano</i> 07/2014; 8(8). <b>DOI:</b>10.1021/nn500921s.</li>
                    <li>Ş. Özden, P. A. S. Autreto, S. Tiwary*, S. Khatiwada, L. Machado, D. S. Galvao, R. Vajtai, E. V. Barrera, P. M. Ajayan: Unzipping Carbon Nanotubes at High Impact. <i>Nano Letters</i> 06/2014; 14(7). <b>DOI:</b>10.1021/nl501753n.</li>
                    <li>Sridhar, L. Ge, C. S. Tiwary, A. C. Hart, S. Ozden, K. Kalaga, S. Lei, S. V. Sridhar, R. K. Sinha, H. Harsh, K. Kordas, P. M. Ajayan, R. Vajtai: Enhanced Field Emission Properties from CNT Arrays Synthesized on Inconel Superalloy. <i>ACS Applied Materials & Interfaces</i> 01/2014; 6(3). <b>DOI:</b>10.1021/am405026y.</li>
                    <li>Chakravarty, C. S. Tiwary*, L. D. Machado, G. Brunetto, S. Vinod, R. M. Yadav, D. S. Galvao, S. V. Joshi, G. Sundararajan, P. M. Ajayan: Zirconia‐Nanoparticle‐Reinforced Morphology‐Engineered Graphene‐Based Foams. <i>Advanced Materials</i> 07/2015; 27(31). <b>DOI:</b>10.1002/adma.201502409.</li>
                    <li>Vinod, C. S. Tiwary*, L. D. Machado, S. Ozden, R. Vajtai, D. S. Galvao, P. M. Ajayan: Synthesis of Ultralow Density 3D Graphene-CNT Foams Using a Two-Step Method. <i>Nanoscale</i> 08/2016; 8(35). <b>DOI:</b>10.1039/C6NR04252J.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        {/* Section 2: Exploration of Two-Dimensional Materials and Composites */}
        <section id="2d-materials" className="flex flex-col md:flex-row-reverse items-center gap-10 py-12 group">
          <div className="md:w-1/2 w-full relative">
            <img src="/banners/r3.jpg" alt="2D Materials and Composites" className="rounded-2xl shadow-lg border border-[#ececec] object-cover w-full h-[340px] md:h-[420px]" style={{objectPosition:'center'}} />
          </div>
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#7A1F1F] parallax-header">Exploration of Two-Dimensional Materials and Composites for Environment, Electronics and Energy Applications</h2>
            <div className="text-lg leading-relaxed mb-4">
              Since the discovery of graphene, science community started exploring different class of atomically thin materials (2D materials). The high surface area to volume ratio of these materials can be utilized for various applications.<br/><br/>
              Our team is exploring innovative 2D materials consisting of oxide, carbide, TMD, nitride etc.
            </div>
            <ul className="mb-4 list-disc list-inside text-[#7A1F1F]">
              <li>2D hBN (Science Advances)</li>
              <li>CVD synthesis of ReS2 (Advanced Materials)</li>
            </ul>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="publications-2d">
                <AccordionTrigger className="text-lg font-semibold text-[#7A1F1F]">Selected Publications</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal list-inside space-y-2 text-base">
                    <li>Kochat, A. Apte, J. A. Hachtel, H. Kumazoe, A. Krishnamoorthy, S. Susarla, J. C. Idrobo, F. Shimojo, P. Vashishta, R. Kalia, A. Nakano, C. S. Tiwary*, P. M. Ajayan: Re-doping in 2D transition metal dichalcogenides as a new route to tailor structural phases and induced magnetism. <i>Advanced Materials</i> 08/2017.</li>
                    <li>Susarla, V. Kochat, A. Kutana, J. A. Hachtel, J. C. Idrobo, R. Vajtai, B. I. Yakobson, C. S. Tiwary*, P. M. Ajayan: Phase Segregation Behavior of 2D Transition Metal Dichalcogenide Binary Alloys Induced by Dissimilar Substitution. <i>Chemistry of Materials</i> 08/2017. <b>DOI:</b>10.1021/acs.chemmater.7b02407.</li>
                    <li>Manimunda, Y. Nakanishi, Y. M. Jaques, S. Susarla, C. F. Woellner, S. Bhowmick, S. A. S. Asif, D. S. Galvão, C. S. Tiwary*, P. M. Ajayan: Nanoscale deformation and friction characteristics of Atomically thin WSe2 and Heterostructure Using Nanoscratch and Raman Spectroscopy. <i>2D Materials</i> 08/2017; 4(4)., <b>DOI:</b>10.1088/2053-1583/aa8475.</li>
                    <li>Wang, V. Kochat, P. Pandey, S. Kashyap, S. Chattopadhyay, A. Samanta, S. Sarkar, P. Manimunda, X. Zhang, S. Asif, A. K. Singh, K. Chattopadhyay, C. S. Tiwary*, P. M. Ajayan: Metal immiscibility route to synthesis of ultra-thin carbides, borides and nitrides. <i>Advanced Materials</i> 04/2017.</li>
                    <li>Susarla, A. Kutana, J. A. Hachtel, V. Kochat, A. Apte, R. Vajtai, J. C. Idrobo, B. I. Yakobson, C. S. Tiwary*, P. M. Ajayan: Quaternary two-dimensional (2D) transition metal dichalcogenides (TMDs) with tunable bandgap. <i>Advanced Materials</i> 05/2017;, <b>DOI:</b>10.1002/adma.201702457</li>
                    <li>Radhakrishnan, D. Das, A. Samanta, C. A. de los Reyes, L. Deng, L. B. Alemany, T. K. Weldeghiorghis, V. N. Khabashesku, V. Kochat, Z. Jin, P. M. Sudeep, A. A. Martí, C. Wu Chu, A. Roy, C. S. Tiwary*, A. K. Singh, P. M. Ajayan: Fluorinated h-BN as magnetic semiconductor. <i>Science Advances</i> 05/2017; 3(7)., <b>DOI:</b>10.1126/sciadv.1700842.</li>
                    <li>P. P. Alves, R. Koizumi, A. Samanta, L. D. Machado, A. Singh, D. S. Galvao, G. G. Silva, C. S. Tiwary*, P. M. Ajayan: OneStep Electrodeposited 3D-Ternary Composite of Zirconia nanoparticles, rGO and PolyPyrrole with Enhanced Supercapacitor Performance. <i>Nano Energy</i> 11/2016.</li>
                    <li>Wu, L. Ma, A. Samanta, M. Liu, B. Li, Y. Yang, J. Yuan, J. Zhang, Y. Gong, J. Lou, R. Vajtai, B. Yakobson, A. Singh, C. S. Tiwary*, P. M. Ajayan: Growth of Molybdenum Carbide-Graphene Hybrids from Molybdenum Disulfide Atomic Layer Template. <i>Advanced Materials Interfaces</i> 11/2016.</li>
                    <li>Keyshar, Y. Gong, G. Ye, G. Brunetto, W. Zhou, D. P. Cole, K. Hackenberg, Y. He, L. Machado, M. Kabbani, A. H. C. Hart, B. Li, D. S. Galvao, A. George, R. Vajtai, C. S. Tiwary*, P. M. Ajayan: Chemical Vapor Deposition of Monolayer Rhenium Disulfide (ReS2). <i>Advanced Materials</i> 05/2015; 27(31). <b>DOI:</b>10.1002/adma.201501795.</li>
                    <li>Vandana, V. Kochat, J. Lee, V. Varshney, S. Yazdi, J. Shen, S. Kosolwattana, S. Vinod, R. Vajtai, A. K. Roy, C. S. Tiwary*, P. M. Ajayan: 2D Heterostructure coatings of hBN-MoS2 layers for corrosion resistance. <i>Journal of Physics D Applied Physics</i> 11/2016; 50(4)., <b>DOI:</b>10.1088/1361-6463/aa5001.</li>
                    <li>Radhakrishnan, A. Samanta, P. M. Sudeep, K. L. Maldonado, S. A. Mani, G. S. Acharya, C. S. Tiwary*, A. K. Singh, P. M. Ajayan: Metal Free Dual Modal Contrast Agents based on Fluorographene Quantum Dots. <i>Particle and Particle Systems Characterization</i> 09/2016.</li>
                    <li>Kochat, C. S. Tiwary, T. Biswas, G. Ramalingam, K. Hsieh, K. Chattopadhyay, S. Raghavan, M. Jain, A. Ghosh: Magnitude and Origin of Electrical Noise at Individual Grain Boundaries in Graphene. <i>Nano Letters</i> 12/2015; 16(1). <b>DOI:</b>10.1021/acs.nanolett.5b04234.</li>
                    <li>R. Aburto, L. B. Alemany, T. K. Weldeghiorghis, S. Ozden, Z. Peng, A. Lherbier, A. R. B. Mendez, C. S. Tiwary, J. T. Tijerina, Z. Yan, M. Tabata, J. C. Charlier, J. M. Tour, P. M. Ajayan: Chemical Makeup and Hydrophilic Behavior of Graphene Oxide Nanoribbons After Low Temperature Fluorination. <i>ACS Nano</i> 05/2015; 9(7). <b>DOI:</b>10.1021/acsnano.5b01330.</li>
                    <li>S. Tiwary*, B. Javvaji, C. Kumar, D. R. Mahapatra, S. Ozden, P. M. Ajayan, K. Chattopadhyay: Chemical-free graphene by unzipping carbon nanotubes using cryo-milling. <i>Carbon</i> 08/2015; 89. <b>DOI:</b>10.1016/j.carbon.2015.03.036.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        {/* Section 3: Metal-Intermetallic Based High Temperature In-Situ Composites */}
        <section id="high-temp-composites" className="flex flex-col md:flex-row items-center gap-10 py-12 group">
          <div className="md:w-1/2 w-full relative">
            <img src="/banners/r5.jpg" alt="High Temp Composites" className="rounded-2xl shadow-lg border border-[#ececec] object-cover w-full h-[340px] md:h-[420px]" style={{objectPosition:'center'}} />
          </div>
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#7A1F1F] parallax-header">Metal-Intermetallic Based High Temperature In-Situ Composites</h2>
            <div className="text-lg leading-relaxed mb-4">
              The high-temperature strength of eutectic alloys attracted the attention of metallurgist community. Such class of alloys can have high strength compared to conventional alloys, but room temperature ductility remains a challenge.<br/><br/>
              Our team develops Al, Cu, Ti, Ni, Nb and Co based eutectic alloys with optimized microstructures.
            </div>
            <ul className="mb-4 list-disc list-inside text-[#7A1F1F]">
              <li>Ternary eutectic structure: Al-Fe-Ni</li>
              <li>Nb-Si based alloys</li>
            </ul>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="publications-high-temp">
                <AccordionTrigger className="text-lg font-semibold text-[#7A1F1F]">Selected Publications</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal list-inside space-y-2 text-base">
                    <li>Pandey, S. Kashyap, C. S. Tiwary*, K. Chattopadhyay: Development of high strength high temperature cast Al-Ni-Cr alloys through evolution of a novel composite eutectic structure. <i>Metallurgical and Materials Transactions A</i> 09/2017.</li>
                    <li>Svenadze, T. Besara, M. F. Ozaydin, C. S. Tiwary, J. K. Wang, S. Radhakrishnan, S. A. Mani, Y. Xin, K. Han, H. Liang, T. Siegrist, P. M. Ajayan: High Hardness in the Biocompatible Intermetallic Compound β-Ti3Au. <i>Science Advances</i> 06/2016.</li>
                    <li>Pandey, C. S. Tiwary*, K. Chattopadhyay: Effects of Minute Addition of Ni on Microstructure and Mechanical Properties of Sn-Zn Eutectic Alloy. <i>Journal of Electronic Materials</i> 06/2016; <b>DOI:</b>10.1007/s11664-016-4742-8.</li>
                    <li>S. Tiwary*, D. R. Mahapatra, K. Chattopadhyay: Effect of length scale on mechanical properties of Al-Cu eutectic alloy. <i>Applied Physics Letters</i> 10/2012; 101(17). <b>DOI:</b>10.1063/1.4761944.</li>
                    <li>S. Tiwary*, S. Kashyap, K. Chattopadhyay: Effect of Mg addition on microstructural, mechanical and environmental properties of Nb-Si eutectic composite. <i>Materials Science and Engineering A</i> 09/2012; 560. <b>DOI:</b>10.1016/j.msea.2012.09.056.</li>
                    <li>Kashyap, C. S. Tiwary*, K. Chattopadhyay: Microstructure and mechanical properties of oxidation resistant suction cast NbSi-Al alloy. <i>Materials Science and Engineering A</i> 08/2012; 559. <b>DOI:</b>10.1016/j.msea.2012.08.027.</li>
                    <li>Kashyap, C. S. Tiwary, K. Chattopadhyay: Effect of Gallium on microstructure and mechanical properties of Nb–Si eutectic alloy. <i>Intermetallics</i> 12/2011; 19(12). <b>DOI:</b>10.1016/j.intermet.2011.05.018.</li>
                    <li>S. Tiwary*, S. Kashyap, D. H. Kim, K. Chattopadhyay: Al based Ultra-Fine Eutectic with High Room Temperature Plasticity and Elevated Temperature Strength. <i>Materials Science and Engineering A</i> 05/2015; 639. <b>DOI:</b>10.1016/j.msea.2015.05.024.</li>
                    <li>S. Tiwary*, S. Kashyap, K. Chattopadhyay: Development of alloys with high strength at elevated temperatures by tuning the bimodal microstructure in the Al–Cu–Ni eutectic system. <i>Scripta Materialia</i> 08/2014; 93. <b>DOI:</b>10.1016/j.scriptamat.2014.08.020.</li>
                    <li>S. Tiwary*, S. Chakraborty, D. R. Mahapatra, K. Chattopadhyay: Length-scale dependent mechanical properties of Al-Cu eutectic alloy: Molecular dynamics based model and its experimental verification. <i>Journal of Applied Physics</i> 05/2014; 115(20). <b>DOI:</b>10.1063/1.4879249.</li>
                    <li>S. Tiwary*, S. Kashyap, K. Chattopadhyay: Microstructural and mechanical behavior study of suction cast Nb-Si binary alloys. <i>Materials Science and Engineering A</i> 06/2013; 583. <b>DOI:</b>10.1016/j.msea.2013.06.045.</li>
                    <li>S. Tiwary*, S. Kashyap, K. Chattopadhyay: Effect of indium addition on microstructural, mechanical and oxidation properties of suction cast Nb-Si eutectic alloy. <i>Materials Science and Technology</i> 05/2013; 29(6). <b>DOI:</b>10.1179/1743284713Y.0000000203.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        {/* Section 4: Structure and Properties Correlation of Nanoparticles */}
        <section id="nanoparticles" className="flex flex-col md:flex-row-reverse items-center gap-10 py-12 group">
          <div className="md:w-1/2 w-full relative">
            <img src="/banners/r8.jpg" alt="Nanoparticles" className="rounded-2xl shadow-lg border border-[#ececec] object-cover w-full h-[340px] md:h-[420px]" style={{objectPosition:'center'}} />
          </div>
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#7A1F1F] parallax-header">Structure and Properties Correlation of Nanoparticles</h2>
            <div className="text-lg leading-relaxed mb-4">
              Nanoparticles (metal and ceramics) exhibit extraordinary physical and chemical properties that can be utilized for structural to biomedical applications.<br/><br/>
              Our group develops innovative methods to synthesize nanoparticles in large quantity using:<br/>
              <ul className="list-disc list-inside ml-6">
                <li>Chemical synthesis</li>
                <li>Mechanical milling</li>
                <li>Cryo-milling</li>
              </ul>
              Properties are correlated with size, morphology, surface and composition.
            </div>
            <ul className="mb-4 list-disc list-inside text-[#7A1F1F]">
              <li>Electronic waste recycling via cryo-milling</li>
              <li>Magnetic nanoparticles for targeted delivery</li>
              <li>ZnO nanoparticle synthesis</li>
            </ul>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="publications-nano">
                <AccordionTrigger className="text-lg font-semibold text-[#7A1F1F]">Selected Publications</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal list-inside space-y-2 text-base">
                    <li>C. S. Tiwary*, S. Kishore, R. Vasireddi, D. R. Mahapatra, P. M. Ajayan, K. Chattopadhyay: Electronic Waste Recycling via Cryo-milling and Nanoparticle Beneficiation. <i>Materials Today</i> 01/2017.</li>
                    <li>C. S. Tiwary*, S. Bhowmick, A. Prakash, R. Chakrabarti, K. Biswas, K. Chattoapadhyay: Ferromagnetism in α-Mn Nanorods. <i>Journal of Applied Physics</i> 02/2017; 121(8)., <b>DOI:</b>10.1063/1.4977062.</li>
                    <li>C. S. Tiwary*, R. J. Mudakavi, S. Kishore, S. Kashyap, R. Elumalai, D. Chakravortty, A. M. Raichur, K. Chattopadhyay: Magnetic iron nanoparticles for Targeted Delivery and as Biocompatible Contrast agents. <i>RSC Advances</i> 12/2016.</li>
                    <li>Wu, S. Ma, J. Sun, J. Gold, C. S. Tiwary, B. Kim, L. Zhu, N. Chopra, I. Odeh, R. Vajtai, A. Yu, R. Luo, J. Lou, G. Ding, P. Kenis, P. M. Ajayan: A Metal-Free Electrocatalyst for Carbon Dioxide Reduction to Multi-Carbon Hydrocarbons and Oxygenates. <i>Nature Communications</i> 11/2016.</li>
                    <li>C. S. Tiwary*, A. K. Kole, D. Vishnu, J. Brahmanandam, D. R. Mahapatra, P. Kumbhakar, K. Chattopadhyay: Stabilization of the high temperature and high pressure cubic phase of ZnO by temperature controlled milling. <i>Journal of Materials Science</i> 08/2015; 51(1). <b>DOI:</b>10.1007/s10853-015-9394-1.</li>
                    <li>Sarkar, C. S. Tiwary, P. Kumbhakar, S. Basu, A. K. Mitra: Yellow-orange light emission from Mn2+ doped ZnS nanoparticles. <i>Phys. E 40, 3115. Physica E Low-dimensional Systems and Nanostructures</i> 09/2008; 40(10). <b>DOI:</b>10.1016/j.physe.2008.04.013.</li>
                    <li>C. S. Tiwary*, R. Sarkar, P. Kumbhakar, A. K. Mitra: Synthesis and optical characterization of monodispersed Mn2+ doped CdS nanoparticles. <i>Phys. Lett. A 372, 5825-5830. Physics Letters A</i> 01/2008; 372(36). <b>DOI:</b>10.1016/j.physleta.2008.07.036.</li>
                    <li>C. S. Tiwary*, C. Srivastava, P. Kumbhakar: Onset of sphalerite to wurtzite transformation in ZnS nanoparticles. <i>Journal of Applied Physics</i> 08/2011; 110(3). <b>DOI:</b>10.1063/1.3622625</li>
                    <li>Verma, K. Biswas, C. S. Tiwary, A. K. Mondal, K. Chattopadhyay: Combined Cryo and Room-Temperature Ball Milling to Produce Ultrafine Halide Crystallites. <i>Metallurgical and Materials Transactions A</i> 04/2011; 42(4). <b>DOI:</b>10.1007/s11661-010-0490-1.</li>
                    <li>C. S. Tiwary*, P. Kumbhakar, A. K. Mondal, A. K. Mitra: Synthesis and enhanced green photoluminescence emission from BCT ZnS nanocrystals. <i>Phys. Status Solidi A 207, 1874. physica status solidi (a)</i> 08/2010; 207(8). <b>DOI:</b>10.1002/pssa.200925341.</li>
                    <li>C. S. Tiwary*, P. Kumbhakar, A. K. Mitra, K. Chattopadhyay: Synthesis of wurtzite-phase ZnS nanocrystal and its optical properties. <i>Journal of Luminescence</i> 11/2009; 129(11). <b>DOI:</b>10.1016/j.jlumin.2009.07.004.</li>
                    <li>Fayaz, C. S. Tiwary, P. T. Kalaichelvan, R. Venkatesan: Blue orange light emission from biogenic synthesized silver nanoparticles using Trichoderma viride. <i>Colloids and surfaces B: Biointerfaces</i> 08/2009; 75(1). <b>DOI:</b>10.1016/j.colsurfb.2009.08.028.</li>
                    <li>Barai, C. S. Tiwary, P. P. Chattopadhyay, K. Chattopadhyay: Synthesis of free standing nanocrystalline Cu by ball milling at cryogenic temperature. <i>Materials Science and Engineering A</i> 07/2012; 558. <b>DOI:</b>10.1016/j.msea.2012.07.059.</li>
                    <li>C. S. Tiwary*, A. Verma, K. Biswas, A. K. Mondal, K. Chattopadhyay: Preparation of ultrafine CsCl crystallites by combined cryogenic and room temperature ball milling. <i>Ceramics International</i> 12/2011; 37(8). <b>DOI:</b>10.1016/j.ceramint.2011.06.029.</li>
                    <li>C. S. Tiwary*, S. Saha, P. Kumbhakar, K. Chattopadhyay: Observation of Combined Effect of Temperature and Pressure on Cubic to Hexagonal Phase Transformation in ZnS at the Nanoscale. <i>Crystal Growth & Design</i> 07/2014; 14(9). <b>DOI:</b>10.1021/cg500657e.</li>
                    <li>C. S. Tiwary*, S. Kashyap, K. Biswas, K. Chattopadhyay: Synthesis of pure iron magnetic nanoparticles in large quantity. <i>Journal of Physics D Applied Physics</i> 09/2013; 46(38). <b>DOI:</b>10.1088/0022-3727/46/38/385001.</li>
                    <li>C. S. Tiwary*, A. Verma, S. Kashyp, K. Biswas, K. Chattopadhyay: Preparation of Freestanding Zn Nanocrystallites by Combined Milling at Cryogenic and Room Temperatures. <i>Metallurgical and Materials Transactions A</i> 04/2013; 44(4). <b>DOI:</b>10.1007/s11661-012-1508-7.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        {/* Section 5: Bio-Inspired Innovative Materials and 3D Printing */}
        <section id="bio-inspired" className="flex flex-col md:flex-row items-center gap-10 py-12 group">
          <div className="md:w-1/2 w-full relative">
            <img src="/banners/r14.jpg" alt="Bio-Inspired and 3D Printing" className="rounded-2xl shadow-lg border border-[#ececec] object-cover w-full h-[340px] md:h-[420px]" style={{objectPosition:'center'}} />
          </div>
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-[#7A1F1F] parallax-header">Bio-Inspired Innovative Materials and 3D Printing</h2>
            <div className="text-lg leading-relaxed mb-4">
              Focus on:<br/>
              <ul className="list-disc list-inside ml-6">
                <li>3D printing of porous ceramics</li>
                <li>Bio-inspired architecture</li>
                <li>Aerospace applications</li>
                <li>Water treatment</li>
                <li>Energy harvesting structures</li>
              </ul>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="publications-bio">
                <AccordionTrigger className="text-lg font-semibold text-[#7A1F1F]">Selected Publications</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal list-inside space-y-2 text-base">
                    <li>M. Sajadi, P. S. Owuor, S. Schara, C. F. Woellner, V. Rodrigues, R. Vajtai, J. Lou, D. S. Galvão, C. S. Tiwary*, P. M. Ajayan: Multi-scale Geometric Design Principles Applied to 3D Printed Schwarzites. <i>Advanced Materials</i> 09/2017;</li>
                    <li>C. Chipara, P. S. Owuor, S. Bhowmick, G. Brunetto, S. Asif, M. Chipara, R. Vajtai, D. S. Galvao, C. S. Tiwary*, P. M. Ajayan: Structural Reinforcement Through Liquid Encapsulation. <i>Advanced Materials Interfaces</i> 10/2016.</li>
                    <li>S. Tiwary*, S. Kishore, S. Sarkar, D. Roy Mahapatra, P. M Ajayan, K. Chattopadhyay: Morphogenesis and mechanostabilization of complex natural and 3D printed shapes. <i>Science Advances</i> 04/2015; <b>DOI:</b>10.1126/sciadv.1400052.</li>
                    <li>Ozden, I. Macwan, P. S. Owuor, S. Kosolwattana, P. A. S. Autreto, S. Silwal, R. Vajtai, C. S. Tiwary, A. Mohite, P. Patra, P. Ajayan: Bacteria as Bio-Template for 3D Carbon Nanotube Architectures. <i>Scientific Reports</i> 07/2017; Article in Press</li>
                    <li>S. Owuor, A. C. Hart, J. Lou, C. S. Tiwary*, P. M. Ajayan: New paradigm in advanced composite and nanocomposite design. <b>DOI:</b>10.1016/j.repl.2017.07.005; Article in Press</li>
                    <li>Intawin, F. N. Sayed, K. Pengpat, J. Joyner, C. S. Tiwary*, P. M. Ajayan: Bio-Derived Hierarchical 3D Architecture from Seeds for Supercapacitor Application. <i>JOM: the journal of the Minerals, Metals & Materials Society</i> 06/2017;, <b>DOI:</b>10.1007/s11837-017-2406-7</li>
                    <li>S. Owuor, S. R. Hiremath, A. C. Chipara, R. Vajtai, J. Lou, D. Roy Mahapatra, C. S. Tiwary*, P. M. Ajayan: Nature Inspired Strategy to Enhance Mechanical Properties via Liquid Reinforcement. <i>Advanced Materials Interfaces</i> 06/2017;, <b>DOI:</b>10.1002/admi.201700240.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        {/* ...repeat for all 5 research sections, alternating image left/right, using r2.jpg, r3.jpg, ... r14.jpg, and all provided content and publications... */}
      </main>
    </div>
  );
};

export default Research;
