import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";

const courses = [
  {
    title: "Noorani Qaida",
    description: "The fundamental course for beginners of all ages. Learn Arabic alphabets, pronunciation, and connecting letters.",
    features: ["Arabic Alphabet", "Pronunciation (Makharij)", "Connecting Letters", "Basic Tajweed Rules"],
    color: "bg-blue-500"
  },
  {
    title: "Nazra Quran",
    description: "Read the Quran fluently by looking at the Mushaf. Focus on correct pronunciation and flow.",
    features: ["Fluent Reading", "Tajweed Application", "Daily Revision", "Correction of Mistakes"],
    color: "bg-green-500"
  },
  {
    title: "Tajweed Ul Quran",
    description: "Master the rules of recitation. Learn characteristics of letters, stops, and beautiful recitation styles.",
    features: ["Advanced Rules", "Melodious Recitation", "Stop Signs", "Heavy & Light Letters"],
    color: "bg-purple-500"
  },
  {
    title: "Hifz (Memorization)",
    description: "Commit the Holy Quran to heart with our systematic memorization program under expert guidance.",
    features: ["Systematic Plan", "Regular Revision", "Memory Retention", "Ijazah Certification"],
    color: "bg-orange-500"
  },
  {
    title: "Islamic Studies",
    description: "Learn about the basics of Islam, Salah, Kalimas, Duas, and Islamic history and values.",
    features: ["Daily Duas", "Method of Salah", "Seerah of Prophet", "Islamic Etiquette"],
    color: "bg-teal-500"
  }
];

export default function Courses() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-heading font-bold text-primary mb-6">Our Courses</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive Islamic education curriculum designed for children and adults.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {courses.map((course, idx) => (
              <div key={idx} className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
                <div className={`h-2 ${course.color}`} />
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-1">{course.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {course.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/contact">
                    <Button className="w-full bg-primary/10 hover:bg-primary hover:text-white text-primary font-semibold transition-colors">
                      Enroll in Course
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
