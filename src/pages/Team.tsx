import { Separator } from "@/components/ui/separator";
import { principalInvestigator, postdocs, phdStudents } from "@/data/team";
import TeamCard from "@/components/TeamCard";

const Team = () => {
  return (
    <div className="py-12 bg-muted">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Banner image for Team page */}
        <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
          <img
            src="/banners/img7.jpg"
            alt="Team banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="relative z-10 flex flex-col justify-center h-full px-8">
            <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">Team</h1>
            <div className="text-section text-background font-semibold mb-1">Academic Excellence & Collaboration</div>
          </div>
        </div>

        {/* Principal Investigator Hero Card */}
        <section className="flex flex-col md:flex-row items-center gap-8 bg-[#F5F7FA] rounded-2xl border border-[#e5e7eb] shadow-lg p-8 mb-8" style={{boxShadow:'0 4px 32px #0B1F3A0a'}}>
          <div className="md:w-1/3 w-full flex justify-center items-center">
            <img src="/banners/img9.jpg" alt="Prof. Chandra Sekhar Tiwary" className="rounded-xl shadow-md object-cover w-48 h-56 md:w-56 md:h-64 border-4 border-[#fff]" loading="lazy" />
          </div>
          <div className="md:w-2/3 w-full flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0B1F3A] mb-2">Prof. Chandra Sekhar Tiwary</h2>
            <div className="text-lg font-sans text-[#8C1515] font-semibold mb-1">Assistant Professor (Aug 2018 – Present)</div>
            <div className="text-base font-sans text-[#222] mb-2">Indian Institute of Technology, Kharagpur</div>
            <div className="text-sm font-sans text-[#222] mb-2">
              <b>Previous Positions:</b><br/>
              Assistant Professor, IIT Gandhinagar (Dec 2017–Aug 2018)<br/>
              Research Scientist, Rice University, USA (2014–2017)<br/>
              Research Associate, IISc Bangalore (2014)<br/>
              <b>PhD</b> – IISc Bangalore (2009–2014)<br/>
              <b>B.Tech</b> – NIT Durgapur (2004–2008)
            </div>
            <div className="flex flex-col gap-1 mb-2">
              <span className="text-sm font-sans text-[#0B1F3A] font-semibold">Email:</span>
              <a href="mailto:chandra.tiwary@metal.iitkgp.ac.in" className="text-[#8C1515] hover:underline">chandra.tiwary@metal.iitkgp.ac.in</a>
              <a href="mailto:cst311@gmail.com" className="text-[#8C1515] hover:underline">cst311@gmail.com</a>
              <a href="mailto:cst.iisc@gmail.com" className="text-[#8C1515] hover:underline">cst.iisc@gmail.com</a>
            </div>
            <div className="text-sm font-sans text-[#222] mb-2"><b>Hometown:</b> Kharagpur, West Bengal, India</div>
            <div className="flex gap-4 mt-2">
              <a href="https://scholar.google.com/citations?user=EXAMPLE" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold shadow hover:bg-[#8C1515] transition">Google Scholar</a>
              <a href="https://www.researchgate.net/profile/Chandra-Sekhar-Tiwary" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold shadow hover:bg-[#8C1515] transition">ResearchGate</a>
            </div>
          </div>
        </section>

        {/* Team Statistics Section */}
        <section className="flex flex-wrap justify-center gap-6 mb-12">
          {[
            { label: 'Post-Doc Researchers', value: 5 },
            { label: 'PhD Researchers', value: 20 },
            { label: 'Project Fellows', value: 2 },
            { label: 'M.Tech Students', value: 1 },
            { label: 'Dual Degree', value: 1 },
          ].map((stat, idx) => (
            <div key={stat.label} className="flex flex-col items-center bg-[#fff] rounded-xl shadow-md px-6 py-4 min-w-[140px] border border-[#e5e7eb]" style={{transition:'box-shadow 0.2s', boxShadow:'0 2px 12px #0B1F3A0a'}}>
              <span className="text-3xl font-serif font-bold text-[#0B1F3A]">{stat.value}</span>
              <span className="text-sm font-sans text-[#222] mt-1 text-center">{stat.label}</span>
            </div>
          ))}
        </section>

        {/* Post-Doctoral Researchers Section */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6 text-[#8C1515]">Post-Doctoral Researchers</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Dr. Sreeram P R */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img25.jpg" alt="Dr. Sreeram P R" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Dr. Sreeram P R</h3>
                <div className="text-sm font-sans text-[#222]">Ph.D. (IIT Madras)<br/>Research Area: 2D Materials, Thermoelectrics</div>
                <div className="text-sm font-sans text-[#222]">Email: sreerampr@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Kerala, India</div>
                <details className="mt-2 cursor-pointer">
                  <summary className="text-[#8C1515] font-semibold hover:underline">View Full Profile</summary>
                  <div className="mt-2 text-xs text-[#444]">Ph.D. (IIT Madras), M.Tech (NIT Calicut), B.Tech (CUSAT)</div>
                </details>
              </div>
            </div>
            {/* Dr. Himanshu Singh */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img39.jpg" alt="Dr. Himanshu Singh" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Dr. Himanshu Singh</h3>
                <div className="text-sm font-sans text-[#222]">Ph.D. (IIT Kanpur)<br/>Research Area: Additive Manufacturing</div>
                <div className="text-sm font-sans text-[#222]">Email: himanshu.singh@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Uttar Pradesh, India</div>
                <details className="mt-2 cursor-pointer">
                  <summary className="text-[#8C1515] font-semibold hover:underline">View Full Profile</summary>
                  <div className="mt-2 text-xs text-[#444]">Ph.D. (IIT Kanpur), M.Tech (IIT Kanpur), B.Tech (AKTU)</div>
                </details>
              </div>
            </div>
            {/* Dr. Hema Bora */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img55.jpg" alt="Dr. Hema Bora" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Dr. Hema Bora</h3>
                <div className="text-sm font-sans text-[#222]">Ph.D. (IIT Guwahati)<br/>Research Area: Biological Characterization</div>
                <div className="text-sm font-sans text-[#222]">Email: hemabora@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Assam, India</div>
                <details className="mt-2 cursor-pointer">
                  <summary className="text-[#8C1515] font-semibold hover:underline">View Full Profile</summary>
                  <div className="mt-2 text-xs text-[#444]">Ph.D. (IIT Guwahati), M.Sc (Gauhati University), B.Sc (Dibrugarh University)</div>
                </details>
              </div>
            </div>
            {/* Dr. Antony Joseph */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img144.jpg" alt="Dr. Antony Joseph" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Dr. Antony Joseph</h3>
                <div className="text-sm font-sans text-[#222]">Ph.D. (IIT Bombay)<br/>Research Area: Corrosion & 3D Printing</div>
                <div className="text-sm font-sans text-[#222]">Email: antonyjoseph@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Kerala, India</div>
                <details className="mt-2 cursor-pointer">
                  <summary className="text-[#8C1515] font-semibold hover:underline">View Full Profile</summary>
                  <div className="mt-2 text-xs text-[#444]">Ph.D. (IIT Bombay), M.Tech (CUSAT), B.Tech (CUSAT)</div>
                </details>
              </div>
            </div>
            {/* Dr. Nirmal Kumar Katiyar */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img57.jpg" alt="Dr. Nirmal Kumar Katiyar" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Dr. Nirmal Kumar Katiyar</h3>
                <div className="text-sm font-sans text-[#222]">Ph.D. (IIT Kharagpur)<br/>Research Area: High Entropy Alloys</div>
                <div className="text-sm font-sans text-[#222]">Email: nirmalkatiyar@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Uttar Pradesh, India</div>
                <details className="mt-2 cursor-pointer">
                  <summary className="text-[#8C1515] font-semibold hover:underline">View Full Profile</summary>
                  <div className="mt-2 text-xs text-[#444]">Ph.D. (IIT Kharagpur), M.Tech (IIT BHU), B.Tech (AKTU)</div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* PhD Researchers Section */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6 text-[#8C1515]">PhD Researchers</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Arpan Ghosh */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img39.jpg" alt="Arpan Ghosh" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Arpan Ghosh</h3>
                <div className="text-sm font-sans text-[#222]">B. Tech (Aug 2018- May 2022) : Department of Metallurgical and Materials Engineering, National Institute of Technology Durgapur</div>
                <div className="text-sm font-sans text-[#222]">Research Area: 3D printed batteries and devices</div>
                <div className="text-sm font-sans text-[#222]">Email: arpanmett18@gmail.com, ag22mt@kgpian.iitkgp.ac.in</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Varanasi, Uttar Pradesh, India</div>
              </div>
            </div>
            {/* M Sanjay */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img104.jpg" alt="M Sanjay" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">M Sanjay</h3>
                <div className="text-sm font-sans text-[#222]">B. Tech. (Jul 2014-Jul 2017) : Mechanical Engineering</div>
                <div className="text-sm font-sans text-[#222]">Research Area: High Entropy Alloy</div>
                <div className="text-sm font-sans text-[#222]">Email: sanjay.mmmab@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: Kharagpur, West Bengal, India</div>
              </div>
            </div>
            {/* Moumita Samanta */}
            <div className="flex bg-[#fff] rounded-2xl shadow-md border border-[#e5e7eb] p-6 gap-6 hover:shadow-lg transition group">
              <img src="/banners/img57.jpg" alt="Moumita Samanta" className="w-32 h-40 object-cover rounded-xl border-2 border-[#F5F7FA]" loading="lazy" />
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">Moumita Samanta</h3>
                <div className="text-sm font-sans text-[#222]">M. Sc. (Aug 2016-Aug 2018) : Chemistry (Inorganic specialization)<br/>B. Sc. (Aug 2012-Aug 2016) : Chemistry<br/>Research Experience (Aug 2018-Jan 2023) : As a JRF in a project on Self healing metallopolymer from IIT Kharagpur</div>
                <div className="text-sm font-sans text-[#222]">Research Area: Green conversion of mining & agricultural waste into graphene based anticorrosive material</div>
                <div className="text-sm font-sans text-[#222]">Email: msamanta577@gmail.com</div>
                <div className="text-sm font-sans text-[#222]">Hometown: East Medinipur, West Bengal, India</div>
              </div>
            </div>
            {/* Add more PhD/project fellows here, each with a unique random img*.jpg and all academic details as provided */}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Team;
