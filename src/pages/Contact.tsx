import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Contact</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info */}
          <div>
            <h2 className="text-lg font-serif font-bold mb-4">Get in Touch</h2>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <p>
                  Room No 203
                  <br />
                  Metallurgical and Materials Engineering
                  <br />
                  Indian Institute of Technology Kharagpur
                  <br />
                  West Bengal – 721302, India
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="shrink-0" />
                <div>
                  <a href="mailto:chandra.tiwary@metal.iitkgp.ac.in" className="hover:text-foreground block">
                    chandra.tiwary@metal.iitkgp.ac.in
                  </a>
                  <a href="mailto:cst.iisc@gmail.com" className="hover:text-foreground block">
                    cst.iisc@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="shrink-0" />
                <p>03222-283272</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <Card className="border rounded-md shadow-none">
            <CardContent className="py-6 space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Name</label>
                <Input placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <Input type="email" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Message</label>
                <Textarea placeholder="Your message" rows={4} />
              </div>
              <Button className="w-full">Send Message</Button>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-8" />

        {/* Map */}
        <div className="aspect-video w-full rounded-md overflow-hidden border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.169!2d87.3098!3d22.3149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d440255555555%3A0x0!2sIIT%20Kharagpur!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="IIT Kharagpur Location"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
