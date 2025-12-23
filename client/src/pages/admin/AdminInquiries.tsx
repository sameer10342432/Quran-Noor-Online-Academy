import { AdminLayout } from "@/components/AdminLayout";
import { useInquiries } from "@/hooks/use-inquiries";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, Trash2, MessageSquare } from "lucide-react";
import { format } from "date-fns";

export default function AdminInquiries() {
  const { inquiries, isLoading, updateInquiry, deleteInquiry } = useInquiries();

  if (isLoading) return <AdminLayout><Loader2 className="animate-spin" /></AdminLayout>;

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Inquiries</h1>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted text-muted-foreground uppercase text-xs font-bold">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Details</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Message</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inquiries?.map((inquiry) => (
                <tr key={inquiry.id} className="hover:bg-muted/20">
                  <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                    {inquiry.createdAt ? format(new Date(inquiry.createdAt), 'MMM d, yyyy') : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold">{inquiry.childName} ({inquiry.childAge})</div>
                    <div className="text-xs text-muted-foreground">Parent: {inquiry.parentName}</div>
                    <div className="text-xs text-muted-foreground">Course: {inquiry.course}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 font-mono text-xs">{inquiry.whatsapp}</div>
                    <div className="text-xs text-muted-foreground">{inquiry.email}</div>
                    <div className="text-xs text-muted-foreground">{inquiry.city}</div>
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate text-muted-foreground">
                    {inquiry.message || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${
                      inquiry.status === 'new' ? 'bg-blue-100 text-blue-700' : 
                      inquiry.status === 'contacted' ? 'bg-yellow-100 text-yellow-700' : 
                      'bg-green-100 text-green-700'
                    }`}>
                      {inquiry.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {inquiry.status === 'new' && (
                      <Button size="icon" variant="ghost" className="text-blue-500 hover:text-blue-700 hover:bg-blue-50" onClick={() => updateInquiry.mutate({ id: inquiry.id, status: 'contacted' })}>
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    )}
                    {inquiry.status !== 'enrolled' && (
                      <Button size="icon" variant="ghost" className="text-green-500 hover:text-green-700 hover:bg-green-50" onClick={() => updateInquiry.mutate({ id: inquiry.id, status: 'enrolled' })}>
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    )}
                    <Button size="icon" variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => { if(confirm('Delete inquiry?')) deleteInquiry.mutate(inquiry.id) }}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!inquiries || inquiries.length === 0) && (
            <div className="text-center py-12 text-muted-foreground">
              No inquiries found.
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
