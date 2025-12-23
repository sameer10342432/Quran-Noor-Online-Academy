import { Link } from "wouter";
import { ArrowRight, BookOpen, Clock, Globe, Award, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { InquiryForm } from "@/components/InquiryForm";
import { Button } from "@/components/ui/button";
import { useCities } from "@/hooks/use-cities";
import quranImg from "@assets/stock_images/holy_quran_with_beau_8020bcbb.jpg";
import classroomImg from "@assets/stock_images/modern_classroom_wit_48cddb05.jpg";
import studentsImg from "@assets/stock_images/group_of_diverse_stu_50537291.jpg";

export default function Home() {
  const { cities } = useCities();

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent-foreground text-sm font-semibold border border-accent/20">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Enrollments Open for New Batch
              </div>
              <h1 className="text-5xl lg:text-7xl font-heading font-bold text-foreground leading-tight">
                Learn Quran <br />
                <span className="text-primary">Online Today</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Connect with certified tutors for personalized Quran lessons. Noorani Qaida, Tajweed, and Hifz programs for kids and adults.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/courses">
                  <Button className="h-12 px-8 bg-primary hover:bg-primary/90 text-white text-lg rounded-xl shadow-lg shadow-primary/25">
                    View Courses
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="h-12 px-8 border-2 border-primary/20 text-primary hover:bg-primary/5 text-lg rounded-xl">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 w-full max-w-xl">
              <InquiryForm className="relative z-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-4">Why Choose Us?</h2>
            <p className="text-muted-foreground">We provide a comprehensive learning environment for your spiritual journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: "Flexible Schedule", desc: "Classes available 24/7 to suit your timezone and routine." },
              { icon: Globe, title: "Expert Tutors", desc: "Qualified and certified teachers from Al-Azhar and around the world." },
              { icon: Award, title: "Certified Learning", desc: "Structured curriculum with progress tracking and certification." }
            ].map((feature, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-heading font-bold text-primary mb-2">Our Popular Courses</h2>
              <p className="text-muted-foreground">Tailored curriculum for every age and level.</p>
            </div>
            <Link href="/courses" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Noorani Qaida", level: "Beginner", desc: "The foundation course for beginners to learn Arabic letters.", icon: BookOpen, color: "from-blue-500 to-blue-600" },
              { title: "Nazra Quran", level: "Intermediate", desc: "Learn to read the Quran fluently with basic Tajweed rules.", icon: BookOpen, color: "from-green-500 to-green-600" },
              { title: "Hifz Program", level: "Advanced", desc: "Memorization course with systematic revision plans.", icon: BookOpen, color: "from-purple-500 to-purple-600" }
            ].map((course, i) => (
              <div key={i} className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className={`h-48 bg-gradient-to-br ${course.color} flex items-center justify-center p-6 relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10 dark:opacity-20">
                    <img src={classroomImg} alt="Course preview" className="w-full h-full object-cover" />
                  </div>
                  <course.icon className="w-16 h-16 text-white/90 relative z-10" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold tracking-wider text-accent uppercase">{course.level}</span>
                  <h3 className="text-2xl font-bold mt-2 mb-3">{course.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{course.desc}</p>
                  <Link href="/contact">
                    <Button variant="ghost" className="w-full justify-between hover:bg-primary/5 hover:text-primary">
                      Enroll Now <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities/Locations SEO */}
      {cities && cities.length > 0 && (
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-heading font-bold text-center mb-12">We Teach Worldwide</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {cities.map((city) => (
                <Link key={city.id} href={`/city/${city.slug}`}>
                  <div className="bg-card px-6 py-3 rounded-full border border-border shadow-sm hover:shadow-md hover:border-primary/50 cursor-pointer transition-all flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="font-medium text-foreground">{city.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">Start Your Spiritual Journey</h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
            Join thousands of students learning Quran from the comfort of their homes. 
            Get your first 3 days completely free.
          </p>
          <Link href="/contact">
            <Button className="h-14 px-10 bg-white text-primary hover:bg-white/90 font-bold text-lg rounded-full shadow-2xl">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
