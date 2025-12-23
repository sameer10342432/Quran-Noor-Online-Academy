import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check, BookOpen, Zap, Trophy, Brain, Lightbulb } from "lucide-react";

const courses = [
  {
    title: "Noorani Qaida",
    description: "The fundamental course for beginners of all ages. Learn Arabic alphabets, pronunciation, and connecting letters.",
    features: ["Arabic Alphabet", "Pronunciation (Makharij)", "Connecting Letters", "Basic Tajweed Rules"],
    color: "from-blue-500 to-blue-600",
    icon: BookOpen
  },
  {
    title: "Nazra Quran",
    description: "Read the Quran fluently by looking at the Mushaf. Focus on correct pronunciation and flow.",
    features: ["Fluent Reading", "Tajweed Application", "Daily Revision", "Correction of Mistakes"],
    color: "from-green-500 to-green-600",
    icon: Zap
  },
  {
    title: "Tajweed Ul Quran",
    description: "Master the rules of recitation. Learn characteristics of letters, stops, and beautiful recitation styles.",
    features: ["Advanced Rules", "Melodious Recitation", "Stop Signs", "Heavy & Light Letters"],
    color: "from-purple-500 to-purple-600",
    icon: Trophy
  },
  {
    title: "Hifz (Memorization)",
    description: "Commit the Holy Quran to heart with our systematic memorization program under expert guidance.",
    features: ["Systematic Plan", "Regular Revision", "Memory Retention", "Ijazah Certification"],
    color: "from-orange-500 to-orange-600",
    icon: Brain
  },
  {
    title: "Islamic Studies",
    description: "Learn about the basics of Islam, Salah, Kalimas, Duas, and Islamic history and values.",
    features: ["Daily Duas", "Method of Salah", "Seerah of Prophet", "Islamic Etiquette"],
    color: "from-teal-500 to-teal-600",
    icon: Lightbulb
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
              <div key={idx} className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
                <div className={`h-32 bg-gradient-to-r ${course.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10 dark:opacity-20">
                    <div className="absolute inset-0 bg-grid-pattern" />
                  </div>
                  <course.icon className="w-16 h-16 text-white/90 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-1 text-sm">{course.description}</p>
                  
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
