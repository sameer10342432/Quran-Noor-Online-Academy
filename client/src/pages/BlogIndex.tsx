import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useBlogs } from "@/hooks/use-blogs";
import { Link } from "wouter";
import { Loader2, ArrowRight } from "lucide-react";
import { format } from "date-fns";

export default function BlogIndex() {
  const { blogs, isLoading } = useBlogs();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-heading font-bold text-primary mb-6">Our Blog</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Articles about Quran, Tajweed, Islamic parenting, and spirituality.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          {isLoading ? (
             <div className="flex justify-center py-20">
               <Loader2 className="w-8 h-8 animate-spin text-primary" />
             </div>
          ) : (
            <div className="grid gap-10">
              {blogs?.map((blog) => (
                <article key={blog.id} className="flex flex-col md:flex-row gap-8 bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="md:w-3/4">
                    <div className="text-sm text-muted-foreground mb-2">
                      {blog.createdAt && format(new Date(blog.createdAt), 'MMMM d, yyyy')}
                    </div>
                    <Link href={`/blog/${blog.slug}`}>
                      <h2 className="text-2xl font-bold mb-3 hover:text-primary transition-colors cursor-pointer">
                        {blog.title}
                      </h2>
                    </Link>
                    <p className="text-muted-foreground leading-relaxed line-clamp-3 mb-6">
                      {blog.metaDescription || blog.content.substring(0, 150) + "..."}
                    </p>
                    <Link href={`/blog/${blog.slug}`} className="inline-flex items-center text-primary font-semibold hover:underline">
                      Read Article <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </article>
              ))}

              {blogs?.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  No articles found. Check back soon!
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
