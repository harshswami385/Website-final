import { Separator } from "@/components/ui/separator";

const Footer = () => (
  <footer className="mt-16 bg-primary text-background border-t border-border">
    <div className="container mx-auto px-4 py-10 text-center text-sm">
      <div className="mb-2 text-xs font-semibold tracking-widest uppercase text-accent">
        Nano-Engineering Research Group
      </div>
      <div className="mb-1 text-base font-serif font-bold">
        Department of Metallurgical and Materials Engineering
      </div>
      <div className="mb-2 text-sm">
        Indian Institute of Technology Kharagpur
      </div>
      <Separator className="my-6 bg-accent/30" />
      <div className="mb-2">
        <span className="font-semibold">Contact:</span> <span className="underline underline-offset-2">chandra.tiwary@metal.iitkgp.ac.in</span>
      </div>
      <div className="mt-3 text-xs text-background/80">
        © {new Date().getFullYear()} NERG, IIT Kharagpur. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
