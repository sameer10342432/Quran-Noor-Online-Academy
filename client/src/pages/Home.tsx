import { Link } from "wouter";
import { ArrowRight, BookOpen, Clock, Globe, Award, CheckCircle, Video, Users, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { Button } from "@/components/ui/button";
import { useCities } from "@/hooks/use-cities";
import quranImg from "@assets/stock_images/holy_quran_with_beau_8020bcbb.jpg";
import classroomImg from "@assets/stock_images/modern_classroom_wit_48cddb05.jpg";
import studentsImg from "@assets/stock_images/group_of_diverse_stu_50537291.jpg";
import onlineClassImg from "@assets/online_class.png";
import nooraniQaidaImg from "@assets/noorani_qaida_thumb.png";
import hifzImg from "@assets/student_learning.png";

export default function Home() {
  const { cities } = useCities();

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={quranImg}
            alt="Noble Quran"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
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
              {
                title: "Noorani Qaida",
                level: "Beginner",
                desc: "The foundation course for beginners to learn Arabic letters.",
                icon: BookOpen,
                image: nooraniQaidaImg
              },
              {
                title: "Nazra Quran",
                level: "Intermediate",
                desc: "Learn to read the Quran fluently with basic Tajweed rules.",
                icon: BookOpen,
                image: quranImg
              },
              {
                title: "Hifz Program",
                level: "Advanced",
                desc: "Memorization course with systematic revision plans.",
                icon: BookOpen,
                image: hifzImg
              }
            ].map((course, i) => (
              <div key={i} className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-2 py-1 rounded bg-primary text-white text-[10px] font-bold tracking-wider uppercase">
                      {course.level}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{course.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">{course.desc}</p>
                  <Link href="/contact">
                    <Button variant="outline" className="w-full justify-between hover:bg-primary hover:text-white border-primary/20">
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

      {/* Learning Method Section */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent opacity-20 blur-2xl rounded-full" />
              <img
                src={onlineClassImg}
                alt="Online Quran Class"
                className="relative rounded-2xl shadow-2xl border-4 border-white dark:border-gray-800 rotate-1 hover:rotate-0 transition-transform duration-500"
              />
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-heading font-bold text-primary">Interactive & Engaging Learning Experience</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Video className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">1-on-1 Video Sessions</h3>
                    <p className="text-muted-foreground">Personalized attention with screen sharing for Noorani Qaida and Quran pages.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Skilled Female & Male Tutors</h3>
                    <p className="text-muted-foreground">Choose a tutor that best fits your family's needs and comfort.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-600 shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Flexible Scheduling</h3>
                    <p className="text-muted-foreground">Classes available 24/7. Reschedule easily if you miss a class.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-4">What Our Students Say</h2>
            <p className="text-muted-foreground">Real stories from our global community of learners.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah K.",
                location: "United Kingdom",
                text: "The teachers are very patient and my son loves his classes. He has improved so much in his recitation.",
                rating: 5
              },
              {
                name: "Ahmed M.",
                location: "USA",
                text: "I learned to read Quran efficiently in just 3 months. The structured curriculum really works. Highly recommended!",
                rating: 5
              },
              {
                name: "Bilal R.",
                location: "Canada",
                text: "Great flexibility with timings. Perfect for working professionals. The convenience of online learning is unmatched.",
                rating: 5
              }
            ].map((review, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow relative">
                <div className="absolute top-8 right-8 opacity-20 text-primary">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.923 14.929 15.081C15.536 14.24 16.321 13.57 17.284 13.07V15H19.01V7H11.01V13C11.01 13.824 11.233 14.61 11.677 15.358C12.122 16.106 12.756 16.793 13.578 17.419L14.017 21ZM5 21L5 18C5 16.896 5.304 15.923 5.911 15.081C6.519 14.24 7.304 13.57 8.268 13.07V15H10V7H2V13C2 13.824 2.223 14.61 2.668 15.358C3.112 16.106 3.746 16.793 4.568 17.419L5 21Z" /></svg>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, stars) => (
                    <Award key={stars} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-6 relative z-10">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{review.name}</h4>
                    <span className="text-xs text-muted-foreground">{review.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
    </div>
  );
}
