import { useRoute } from "wouter";
import { useCity } from "@/hooks/use-cities";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function City() {
  const [match, params] = useRoute("/city/:slug");
  const slug = match ? params.slug : "";
  const { data: city, isLoading } = useCity(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!city) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">City Not Found</h1>
        <a href="/" className="text-primary hover:underline">Return Home</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* City Hero */}
      <section className="pt-24 pb-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-4 block">
            Online Quran Classes in
          </span>
          <h1 className="text-5xl font-heading font-bold text-primary mb-6">
            {city.name}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional online Quran tutors available for students in {city.name}.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-2/3 prose prose-lg prose-headings:font-heading prose-headings:text-primary prose-a:text-primary max-w-none">
              <ReactMarkdown>{city.content || `Welcome to our Quran academy servicing ${city.name}.`}</ReactMarkdown>
            </div>
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                <InquiryForm defaultCity={city.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
