import { Separator } from "@/components/ui/separator";

const Footer = () => (
  <footer className="mt-16">
    <Separator />
    <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
      <p className="font-serif font-semibold text-foreground mb-1">
        Nano-Engineering Research Group
      </p>
      <p>
        Department of Metallurgical and Materials Engineering
        <br />
        Indian Institute of Technology Kharagpur
      </p>
      <p className="mt-3">
        © {new Date().getFullYear()} NERG, IIT Kharagpur. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
