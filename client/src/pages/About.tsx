import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Target, Lightbulb, Users } from "lucide-react";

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
        <div className="container mx-auto px-4 max-w-4xl space-y-12 text-lg leading-relaxed text-muted-foreground">
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Mission</h2>
            <p>
              Quran Noor Academy was founded with a singular vision: to make Quranic education accessible to everyone, everywhere. 
              We believe that distance should never be a barrier to learning the words of Allah. Using modern technology, we bring 
              qualified tutors directly to your screen, ensuring a personalized and effective learning experience.
            </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Methodology</h2>
            <p>
              We employ a one-on-one teaching method which allows tutors to focus entirely on a single student. This personalized 
              attention helps in identifying strengths and areas for improvement, enabling students to progress at their own pace. 
              We use interactive tools, screen sharing, and digital whiteboards to make lessons engaging for children.
            </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Tutors</h2>
            <p>
              Our team consists of certified Hafiz and Qaris who have years of experience in teaching online. They are not only 
              experts in Tajweed and recitation but are also trained to handle children with patience and care. All tutors undergo 
              a rigorous selection process and background check to ensure safety and quality.
            </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
