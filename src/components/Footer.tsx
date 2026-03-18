import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { fetchAdminJson } from "@/lib/adminApi";
import ContentLoader from "@/components/ContentLoader";

type HomepageSettings = {
  content?: {
    footerGroupName?: string;
    footerDepartment?: string;
    footerInstitute?: string;
    footerContactEmail?: string;
    footerCopyright?: string;
  };
};

const defaults = {
  footerGroupName: "Nano-Engineering Research Group",
  footerDepartment: "Department of Metallurgical and Materials Engineering",
  footerInstitute: "Indian Institute of Technology Kharagpur",
  footerContactEmail: "chandra.tiwary@metal.iitkgp.ac.in",
  footerCopyright: "NERG, IIT Kharagpur. All rights reserved.",
};

const Footer = () => {
  const [content, setContent] = useState(defaults);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchAdminJson<HomepageSettings>("/api/public/settings/homepage");
        if (!data?.content) return;
        setContent((prev) => ({ ...prev, ...data.content }));
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  if (loading) {
    return (
      <footer className="mt-16 bg-primary text-background border-t border-border">
        <div className="container mx-auto px-4 py-10 text-center text-sm">
          <ContentLoader message="Loading footer..." minHeightClass="min-h-[80px]" className="text-background" />
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-16 bg-primary text-background border-t border-border">
      <div className="container mx-auto px-4 py-10 text-center text-sm">
        <div className="mb-2 text-xs font-semibold tracking-widest uppercase text-accent">
          {content.footerGroupName}
        </div>
        <div className="mb-1 text-base font-serif font-bold">{content.footerDepartment}</div>
        <div className="mb-2 text-sm">{content.footerInstitute}</div>
        <Separator className="my-6 bg-accent/30" />
        <div className="mb-2">
          <span className="font-semibold">Contact:</span>{" "}
          <span className="underline underline-offset-2">{content.footerContactEmail}</span>
        </div>
        <div className="mt-3 text-xs text-background/80">
          © {new Date().getFullYear()} {content.footerCopyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
