import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { useBlogs } from "@/hooks/use-blogs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBlogSchema } from "@shared/schema";
import { z } from "zod";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function AdminBlogs() {
  const { blogs, isLoading, createBlog, deleteBlog } = useBlogs();
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof insertBlogSchema>>({
    resolver: zodResolver(insertBlogSchema),
    defaultValues: {
      title: "",
      slug: "",
      content: "",
      metaTitle: "",
      metaDescription: ""
    }
  });

  const onSubmit = (data: z.infer<typeof insertBlogSchema>) => {
    createBlog.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
      ['link', 'image'],
      ['clean']
    ],
  };

  const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image'
  ];

  if (isLoading) return <AdminLayout><Loader2 className="animate-spin" /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Blog Posts</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Plus className="w-4 h-4" /> New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Blog Post</DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input {...form.register("title")} className="mt-1" placeholder="Article Title" />
                {form.formState.errors.title && <span className="text-red-500 text-xs">{form.formState.errors.title.message}</span>}
              </div>
              <div>
                <label className="text-sm font-medium">Slug (URL friendly)</label>
                <Input {...form.register("slug")} className="mt-1" placeholder="article-title-slug" />
                {form.formState.errors.slug && <span className="text-red-500 text-xs">{form.formState.errors.slug.message}</span>}
              </div>
              <div className="h-80 pb-12">
                <label className="text-sm font-medium mb-1 block">Content</label>
                <ReactQuill
                  theme="snow"
                  value={form.watch("content")}
                  onChange={(value) => form.setValue("content", value)}
                  modules={modules}
                  formats={formats}
                  className="h-64"
                />
                {form.formState.errors.content && <span className="text-red-500 text-xs mt-1 block">{form.formState.errors.content.message}</span>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Meta Title (SEO)</label>
                  <Input {...form.register("metaTitle")} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Meta Description (SEO)</label>
                  <Input {...form.register("metaDescription")} className="mt-1" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary" disabled={createBlog.isPending}>
                {createBlog.isPending ? "Creating..." : "Publish Post"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {blogs?.map((blog) => (
          <div key={blog.id} className="bg-card p-6 rounded-xl border border-border flex justify-between items-center shadow-sm">
            <div>
              <h3 className="text-xl font-bold">{blog.title}</h3>
              <p className="text-muted-foreground text-sm font-mono mt-1">/{blog.slug}</p>
            </div>
            <Button variant="destructive" size="icon" onClick={() => { if (confirm('Delete post?')) deleteBlog.mutate(blog.id) }}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        {(!blogs || blogs.length === 0) && <p className="text-center py-10 text-muted-foreground">No blog posts yet.</p>}
      </div>
    </AdminLayout>
  );
}
