import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Star, Award, Clock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

import teacherMale1 from "@assets/teacher_male_1.png";

const teachersData = [
  {
    id: 1,
    name: "Ustaz Muhammad Ali",
    specialization: "Tajweed & Quran Recitation",
    experience: 15,
    rating: 5,
    bio: "Certified from Al-Azhar University with 15+ years of teaching experience. Expert in Tajweed and Quran memorization.",
    certification: "Al-Azhar University, Cairo",
    availability: "Available for online classes",
    image: teacherMale1
  },
  {
    id: 2,
    name: "Ustaza Fatima Khan",
    specialization: "Noorani Qaida & Kids Classes",
    experience: 10,
    rating: 5,
    bio: "Specialized in teaching children with patience and interactive methods. Makes learning fun and engaging.",
    certification: "Islamic Academy of Pakistan",
    availability: "Weekdays & Weekends",
    image: null
  },
  {
    id: 3,
    name: "Ustaz Ahmed Hassan",
    specialization: "Hifz Program",
    experience: 20,
    rating: 5,
    bio: "Hafiz-e-Quran with 20 years of experience. Helped hundreds of students complete their Hifz journey.",
    certification: "Madinah Islamic University",
    availability: "Flexible timing",
    image: null
  },
  {
    id: 4,
    name: "Ustaza Aisha Malik",
    specialization: "Islamic Studies & Seerah",
    experience: 12,
    rating: 5,
    bio: "Masters in Islamic Studies. Passionate about teaching Islamic history and Prophetic biography.",
    certification: "International Islamic University",
    availability: "Evening classes",
    image: null
  }
];

export default function Teachers() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-12 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-heading font-bold text-primary mb-6">Meet Our Expert Teachers</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Certified and experienced educators dedicated to your spiritual journey.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {teachersData.map((teacher) => (
              <div key={teacher.id} className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col md:flex-row h-full md:h-80">
                <div className="md:w-2/5 relative bg-muted shrink-0">
                  {teacher.image ? (
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-full object-cover text-transparent"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-6 text-center">
                      <div className="text-6xl font-bold text-primary/20 mb-2">{teacher.name[0]}</div>
                      <p className="text-sm font-medium text-accent">{teacher.specialization}</p>
                    </div>
                  )}
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                  <div className="mb-auto">
                    <h3 className="text-2xl font-bold mb-2">{teacher.name}</h3>
                    <p className="text-accent font-semibold mb-4">{teacher.specialization}</p>

                    <div className="space-y-3 mb-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{teacher.experience}+ years experience</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-accent" />
                        <span>{teacher.certification}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-primary" />
                        <span>{teacher.availability}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(teacher.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{teacher.bio}</p>

                    <Link href="/contact">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                        Book a Trial Class
                      </Button>
                    </Link>
                  </div>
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
