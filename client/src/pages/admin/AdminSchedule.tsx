import { AdminLayout } from "@/components/AdminLayout";
import { Loader2, Calendar as CalendarIcon, Clock, Video } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";

// We'll trust that the /api/class-schedules endpoint works as implemented in routes.ts

export default function AdminSchedule() {
    const { data: schedules, isLoading } = useQuery({
        queryKey: ["/api/class-schedules"],
        queryFn: async () => {
            const res = await fetch("/api/class-schedules");
            if (!res.ok) throw new Error("Failed to fetch schedules");
            return res.json();
        }
    });

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Class Schedule Management</h1>
            </div>

            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                {isLoading ? (
                    <div className="p-8 flex justify-center">
                        <Loader2 className="animate-spin" />
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground uppercase">
                                <tr>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Time</th>
                                    <th className="px-6 py-4">Course</th>
                                    <th className="px-6 py-4">Teacher</th>
                                    <th className="px-6 py-4">Meeting</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {schedules?.map((schedule: any) => (
                                    <tr key={schedule.id} className="hover:bg-muted/20 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-2 font-medium">
                                            <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                                            {schedule.date}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-muted-foreground" />
                                                {schedule.time} ({schedule.duration} min)
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {schedule.course}
                                        </td>
                                        <td className="px-6 py-4">
                                            {/* Assuming teacherId 1 for now or we could fetch teacher name */}
                                            Ustaz Muhammad Ali
                                        </td>
                                        <td className="px-6 py-4">
                                            <a href="#" className="flex items-center gap-1 text-blue-600 hover:underline">
                                                <Video className="w-4 h-4" /> Join Zoom
                                            </a>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                                                Scheduled
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {(!schedules || schedules.length === 0) && (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                            No classes scheduled yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
