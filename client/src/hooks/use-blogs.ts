import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertBlog } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useBlogs() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: blogs, isLoading } = useQuery({
    queryKey: [api.blogs.list.path],
    queryFn: async () => {
      const res = await fetch(api.blogs.list.path);
      if (!res.ok) throw new Error("Failed to fetch blogs");
      return api.blogs.list.responses[200].parse(await res.json());
    },
  });

  const createBlog = useMutation({
    mutationFn: async (data: InsertBlog) => {
      const res = await fetch(api.blogs.create.path, {
        method: api.blogs.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create blog");
      return api.blogs.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.blogs.list.path] });
      toast({ title: "Created", description: "Blog post published." });
    },
  });

  const deleteBlog = useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.blogs.delete.path, { id });
      const res = await fetch(url, { method: api.blogs.delete.method });
      if (!res.ok) throw new Error("Failed to delete blog");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.blogs.list.path] });
      toast({ title: "Deleted", description: "Blog post removed." });
    },
  });

  return { blogs, isLoading, createBlog, deleteBlog };
}

export function useBlog(slug: string) {
  return useQuery({
    queryKey: [api.blogs.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.blogs.get.path, { slug });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch blog");
      return api.blogs.get.responses[200].parse(await res.json());
    },
  });
}
