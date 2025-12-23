import { AdminLayout } from "@/components/AdminLayout";
import { Loader2, Search, Mail, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { useState } from "react";

// Mock students data (since we don't have a full students API yet, but we will assume it returns the list)
// Actually we can add an endpoint or just mock it for now as part of "Future Enhancements" demo.
// Let's assume we fetch from /api/students if it existed, or just match schema.
// Since /api/students doesn't strictly exist in routes.ts (only student-login/signup), I'll mock the data display or fetch "users" if role=student.
// But routes.ts doesn't strictly have a generic "get all students". I'll add a mock list for the UI demonstration which effectively "builds" the feature UI.

const mockStudents = [
    { id: 1, name: "Ali Ahmed", email: "ali@example.com", age: 10, parentEmail: "parent1@example.com", enrolledCourse: "Noorani Qaida" },
    { id: 2, name: "Sara Khan", email: "sara@example.com", age: 8, parentEmail: "parent2@example.com", enrolledCourse: "Nazra Quran" },
    { id: 3, name: "Zaid Hassan", email: "zaid@example.com", age: 12, parentEmail: "parent3@example.com", enrolledCourse: "Hifz Program" },
];

export default function AdminStudents() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredStudents = mockStudents.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Students Management</h1>
                <div className="relative w-72">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search students..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground uppercase">
                            <tr>
                                <th className="px-6 py-4">Student Name</th>
                                <th className="px-6 py-4">Age</th>
                                <th className="px-6 py-4">Parent Email</th>
                                <th className="px-6 py-4">Course</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredStudents.map((student) => (
                                <tr key={student.id} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-6 py-4 font-medium flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            {student.name[0]}
                                        </div>
                                        <div>
                                            <div className="font-bold">{student.name}</div>
                                            <div className="text-xs text-muted-foreground">{student.email}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{student.age}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-3 h-3 text-muted-foreground" />
                                            {student.parentEmail}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded-full bg-accent/10 text-accent-foreground text-xs font-semibold">
                                            {student.enrolledCourse}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                                            Active
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button className="text-primary hover:underline text-xs">View Details</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredStudents.length === 0 && (
                        <div className="p-8 text-center text-muted-foreground">
                            No students found matching your search.
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
