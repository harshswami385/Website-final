import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ContentLoader from "@/components/ContentLoader";

const ADMIN_API_BASE = (import.meta.env.VITE_ADMIN_PANEL_URL || "http://localhost:3101").replace(/\/$/, "");

const defaultContactContent = {
  bannerImageUrl: "/banners/contact.jpg",
  contactPersonName: "Chandra Sekhar Tiwary",
  addressLine1: "Room no-203",
  addressLine2: "Metallurgical and Materials Engineering",
  addressLine3: "Indian Institute of Technology Kharagpur",
  addressLine4: "Kharagpur, West Bengal - 721302, India",
  emailPrimary: "chandra.tiwary@metal.iitkgp.ac.in",
  emailSecondary: "cst.iisc@gmail.com",
  emailTertiary: "cst311@gmail.com",
  phone: "03222-283327",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.169!2d87.3098!3d22.3149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d440255555555%3A0x0!2sIIT%20Kharagpur!5e0!3m2!1sen!2sin!4v1234567890",
};

const Contact = () => {
  const [content, setContent] = useState(defaultContactContent);
  const [loadingContent, setLoadingContent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const fetchContactContent = async () => {
      try {
        const res = await fetch(`${ADMIN_API_BASE}/api/public/settings/contact`);
        if (!res.ok) return;

        const data = await res.json();
        setContent({
          ...defaultContactContent,
          ...(data?.content || {}),
        });
      } catch (error) {
        console.error("Failed to fetch contact content", error);
      } finally {
        setLoadingContent(false);
      }
    };

    fetchContactContent();
  }, []);

  const emails = useMemo(
    () => [content.emailPrimary, content.emailSecondary, content.emailTertiary].filter(Boolean),
    [content.emailPrimary, content.emailSecondary, content.emailTertiary]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    setSubmitting(true);

    try {
      const res = await fetch(`${ADMIN_API_BASE}/api/contact-messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          source: "website",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback(data?.message || "Failed to send message");
        return;
      }

      setFeedback("Message sent successfully");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to submit contact message", error);
      setFeedback("Failed to send message");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingContent) {
    return (
      <div className="py-12 bg-muted min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <ContentLoader message="Loading contact details..." minHeightClass="min-h-[70vh]" />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-muted min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Banner image for Contact page */}
        <div className="relative h-[220px] w-full mb-10 rounded-lg overflow-hidden">
          <img
            src={content.bannerImageUrl || "/banners/contact.jpg"}
            alt="Contact banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="relative z-10 flex flex-col justify-center h-full px-8">
            <h1 className="text-hero font-serif text-background drop-shadow-lg mb-2">Contact</h1>
            <div className="text-section text-background font-semibold mb-1">Reach Out to Us</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info */}
          <div>
            <h2 className="text-lg font-serif font-bold mb-4">Contact Details</h2>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <p>
                  <span className="font-semibold">{content.contactPersonName}</span><br />
                  {content.addressLine1}<br />
                  {content.addressLine2}<br />
                  {content.addressLine3}<br />
                  {content.addressLine4}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="shrink-0 mt-0.5" />
                <div>
                  {emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="hover:text-foreground block">
                      {email}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="shrink-0" />
                <p>{content.phone}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <Card className="border rounded-md shadow-none">
            <CardContent className="py-6 space-y-4">
              <form className="space-y-4" onSubmit={handleSubmit}>
                {feedback && (
                  <div className="rounded border bg-slate-50 px-3 py-2 text-sm text-slate-700">{feedback}</div>
                )}
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Name</label>
                  <Input
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Email</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea
                    placeholder="Your message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
                <Button className="w-full" type="submit" disabled={submitting || loadingContent}>
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-8" />

        {/* Map */}
        <div className="aspect-video w-full rounded-md overflow-hidden border">
          <iframe
            src={content.mapEmbedUrl}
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
