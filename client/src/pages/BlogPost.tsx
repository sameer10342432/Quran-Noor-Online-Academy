import { useRoute } from "wouter";
import { useBlog } from "@/hooks/use-blogs";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InquiryForm } from "@/components/InquiryForm";
import { Loader2, Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { format } from "date-fns";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  const slug = match ? params.slug : "";
  const { data: blog, isLoading } = useBlog(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
        <a href="/blog" className="text-primary hover:underline">Return to Blog</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <article className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <header className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
              {blog.title}
            </h1>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{blog.createdAt && format(new Date(blog.createdAt), 'MMMM d, yyyy')}</span>
            </div>
          </header>

          <div className="prose prose-lg prose-green mx-auto mb-20">
            <ReactMarkdown>{blog.content}</ReactMarkdown>
          </div>

          {/* CTA within blog */}
          <div className="bg-muted/30 rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-primary mb-4">Want to learn more?</h3>
            <p className="text-muted-foreground mb-8">Join our online Quran classes tailored for all ages.</p>
            <div className="max-w-xl mx-auto">
              <InquiryForm />
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
