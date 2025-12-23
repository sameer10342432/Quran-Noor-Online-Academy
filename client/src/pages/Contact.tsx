import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import classroomImg from "@assets/stock_images/modern_classroom_wit_48cddb05.jpg";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h1 className="text-5xl font-heading font-bold text-primary mb-6">Contact Us</h1>
              <p className="text-xl text-muted-foreground mb-12">
                Have questions? Ready to start your free trial? We are here to help 24/7.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group hover-elevate p-4 rounded-xl transition-all">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Email Us</h3>
                    <p className="text-muted-foreground">info@qurannoor.com</p>
                    <p className="text-muted-foreground">support@qurannoor.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group hover-elevate p-4 rounded-xl transition-all">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 shrink-0 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">WhatsApp</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground mt-1">Instant response available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group hover-elevate p-4 rounded-xl transition-all">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-500 shrink-0 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Call Us</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground mt-1">Available 24/7 for inquiries</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group hover-elevate p-4 rounded-xl transition-all">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Global Presence</h3>
                    <p className="text-muted-foreground">We serve students in USA, UK, Canada, Australia, and worldwide.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <InquiryForm className="sticky top-24" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
