import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertInquiry } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useInquiries() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: inquiries, isLoading } = useQuery({
    queryKey: [api.inquiries.list.path],
    queryFn: async () => {
      const res = await fetch(api.inquiries.list.path);
      if (!res.ok) throw new Error("Failed to fetch inquiries");
      return api.inquiries.list.responses[200].parse(await res.json());
    },
  });

  const createInquiry = useMutation({
    mutationFn: async (data: InsertInquiry) => {
      const res = await fetch(api.inquiries.create.path, {
        method: api.inquiries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit inquiry");
      }
      return api.inquiries.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.inquiries.list.path] });
      toast({ title: "Submitted!", description: "We will contact you shortly." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const updateInquiry = useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertInquiry>) => {
      const url = buildUrl(api.inquiries.update.path, { id });
      const res = await fetch(url, {
        method: api.inquiries.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update inquiry");
      return api.inquiries.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.inquiries.list.path] });
      toast({ title: "Updated", description: "Inquiry status updated." });
    },
  });

  const deleteInquiry = useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.inquiries.delete.path, { id });
      const res = await fetch(url, { method: api.inquiries.delete.method });
      if (!res.ok) throw new Error("Failed to delete inquiry");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.inquiries.list.path] });
      toast({ title: "Deleted", description: "Inquiry removed." });
    },
  });

  return { inquiries, isLoading, createInquiry, updateInquiry, deleteInquiry };
}
