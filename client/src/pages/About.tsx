import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Target, Lightbulb, Users } from "lucide-react";
import classroomImg from "@assets/stock_images/modern_classroom_wit_48cddb05.jpg";
import studentsImg from "@assets/stock_images/group_of_diverse_stu_50537291.jpg";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-24 pb-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-heading font-bold text-primary mb-6">About Us</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dedicated to spreading the light of the Quran globally.
          </p>
        </div>
      </section>
      
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                  <Target className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Our Mission</h2>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Quran Noor Academy was founded with a singular vision: to make Quranic education accessible to everyone, everywhere. 
                    We believe that distance should never be a barrier to learning the words of Allah. Using modern technology, we bring 
                    qualified tutors directly to your screen, ensuring a personalized and effective learning experience.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-80">
              <img src={classroomImg} alt="Modern classroom" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
            <div className="rounded-2xl overflow-hidden shadow-lg h-80 order-2 lg:order-1">
              <img src={studentsImg} alt="Student learning" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0">
                  <Lightbulb className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Our Methodology</h2>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    We employ a one-on-one teaching method which allows tutors to focus entirely on a single student. This personalized 
                    attention helps in identifying strengths and areas for improvement, enabling students to progress at their own pace. 
                    We use interactive tools, screen sharing, and digital whiteboards to make lessons engaging for children.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-12 border border-primary/20">
            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center text-primary shrink-0">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Tutors</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Our team consists of certified Hafiz and Qaris who have years of experience in teaching online. They are not only 
                  experts in Tajweed and recitation but are also trained to handle children with patience and care. All tutors undergo 
                  a rigorous selection process and background check to ensure safety and quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
