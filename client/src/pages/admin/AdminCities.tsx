import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { useCities } from "@/hooks/use-cities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, Plus, Trash2, MapPin } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCitySchema } from "@shared/schema";
import { z } from "zod";

export default function AdminCities() {
  const { cities, isLoading, createCity, deleteCity } = useCities();
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof insertCitySchema>>({
    resolver: zodResolver(insertCitySchema),
    defaultValues: {
      name: "",
      slug: "",
      content: "",
      metaTitle: "",
      metaDescription: "",
      isActive: true
    }
  });

  const onSubmit = (data: z.infer<typeof insertCitySchema>) => {
    createCity.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  if (isLoading) return <AdminLayout><Loader2 className="animate-spin" /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">City Pages</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Plus className="w-4 h-4" /> Add City
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create City SEO Page</DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-sm font-medium">City Name</label>
                <Input {...form.register("name")} className="mt-1" placeholder="e.g. London" />
              </div>
              <div>
                <label className="text-sm font-medium">Slug</label>
                <Input {...form.register("slug")} className="mt-1" placeholder="online-quran-london" />
              </div>
              <div>
                <label className="text-sm font-medium">SEO Content (Markdown)</label>
                <Textarea {...form.register("content")} className="mt-1 h-32" placeholder="Specific text for this city..." />
              </div>
              <Button type="submit" className="w-full bg-primary" disabled={createCity.isPending}>
                {createCity.isPending ? "Creating..." : "Create Page"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cities?.map((city) => (
          <div key={city.id} className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col justify-between">
             <div className="flex items-start justify-between mb-4">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                   <MapPin className="w-5 h-5" />
                 </div>
                 <div>
                    <h3 className="font-bold">{city.name}</h3>
                    <p className="text-xs text-muted-foreground">/{city.slug}</p>
                 </div>
               </div>
               <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => { if(confirm('Delete city page?')) deleteCity.mutate(city.id) }}>
                 <Trash2 className="w-4 h-4" />
               </Button>
             </div>
             <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
                SEO Page Active
             </div>
          </div>
        ))}
        {(!cities || cities.length === 0) && <p className="col-span-full text-center py-10 text-muted-foreground">No city pages created yet.</p>}
      </div>
    </AdminLayout>
  );
}
