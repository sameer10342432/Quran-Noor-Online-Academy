import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertCity } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCities() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: cities, isLoading } = useQuery({
    queryKey: [api.cities.list.path],
    queryFn: async () => {
      const res = await fetch(api.cities.list.path);
      if (!res.ok) throw new Error("Failed to fetch cities");
      return api.cities.list.responses[200].parse(await res.json());
    },
  });

  const createCity = useMutation({
    mutationFn: async (data: InsertCity) => {
      const res = await fetch(api.cities.create.path, {
        method: api.cities.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create city");
      return api.cities.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.cities.list.path] });
      toast({ title: "Created", description: "City page created." });
    },
  });

  const deleteCity = useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.cities.delete.path, { id });
      const res = await fetch(url, { method: api.cities.delete.method });
      if (!res.ok) throw new Error("Failed to delete city");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.cities.list.path] });
      toast({ title: "Deleted", description: "City page removed." });
    },
  });

  return { cities, isLoading, createCity, deleteCity };
}

export function useCity(slug: string) {
  return useQuery({
    queryKey: [api.cities.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.cities.get.path, { slug });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch city");
      return api.cities.get.responses[200].parse(await res.json());
    },
  });
}
