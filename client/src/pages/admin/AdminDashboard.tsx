import { AdminLayout } from "@/components/AdminLayout";
import { useInquiries } from "@/hooks/use-inquiries";
import { useBlogs } from "@/hooks/use-blogs";
import { useCities } from "@/hooks/use-cities";
import { Users, FileText, Map, Clock } from "lucide-react";

export default function AdminDashboard() {
  const { inquiries } = useInquiries();
  const { blogs } = useBlogs();
  const { cities } = useCities();

  const stats = [
    { label: "Total Inquiries", value: inquiries?.length || 0, icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Pending", value: inquiries?.filter(i => i.status === 'new').length || 0, icon: Clock, color: "text-orange-500", bg: "bg-orange-50" },
    { label: "Published Blogs", value: blogs?.length || 0, icon: FileText, color: "text-green-500", bg: "bg-green-50" },
    { label: "Active Cities", value: cities?.length || 0, icon: Map, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
            <p className="text-muted-foreground font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-xl font-bold mb-4">Recent Inquiries</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Parent</th>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inquiries?.slice(0, 5).map((inquiry) => (
                <tr key={inquiry.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3">{inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleDateString() : 'N/A'}</td>
                  <td className="px-4 py-3 font-medium">{inquiry.parentName}</td>
                  <td className="px-4 py-3">{inquiry.childName}</td>
                  <td className="px-4 py-3">{inquiry.city}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      inquiry.status === 'new' ? 'bg-blue-100 text-blue-700' : 
                      inquiry.status === 'contacted' ? 'bg-yellow-100 text-yellow-700' : 
                      'bg-green-100 text-green-700'
                    }`}>
                      {inquiry.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!inquiries || inquiries.length === 0) && (
            <p className="text-center py-4 text-muted-foreground">No inquiries yet.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
