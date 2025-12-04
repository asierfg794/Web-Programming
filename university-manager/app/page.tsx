"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "./components/Navbar";

type Course = {
  id: number;
  title: string;
  description: string;
  credits: number;
  professor: { email: string };
};

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  
  // Form states
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [credits, setCredits] = useState(0);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") fetchCourses();
  }, [status, router]);

  const fetchCourses = async () => {
    const res = await fetch("/api/courses");
    const data = await res.json();
    setCourses(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/courses/${editingId}` : "/api/courses";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description: desc, credits }),
    });

    // Reset form
    setTitle(""); setDesc(""); setCredits(0); setEditingId(null);
    fetchCourses();
  };

  const handleDelete = async (id: number) => {
    if(!confirm("Are you sure?")) return;
    await fetch(`/api/courses/${id}`, { method: "DELETE" });
    fetchCourses();
  };

  const handleEdit = (course: Course) => {
    setEditingId(course.id);
    setTitle(course.title);
    setDesc(course.description);
    setCredits(course.credits);
  };

  if (status === "loading") return <p>Loading...</p>;

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto p-4 flex gap-8">
        {/* Form Section */}
        <div className="w-1/3 bg-white p-6 rounded shadow h-fit">
          <h2 className="text-xl font-bold mb-4 text-black">{editingId ? "Edit Course" : "Add New Course"}</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input placeholder="Course Title" value={title} onChange={e => setTitle(e.target.value)} className="border p-2 rounded text-black" required />
            <textarea placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} className="border p-2 rounded text-black" required />
            <input type="number" placeholder="Credits" value={credits} onChange={e => setCredits(Number(e.target.value))} className="border p-2 rounded text-black" required />
            <button type="submit" className={`p-2 rounded text-white ${editingId ? 'bg-yellow-500' : 'bg-green-600'}`}>
              {editingId ? "Update Course" : "Create Course"}
            </button>
            {editingId && <button type="button" onClick={() => setEditingId(null)} className="text-gray-500">Cancel</button>}
          </form>
        </div>

        {/* List Section */}
        <div className="w-2/3">
          <h2 className="text-2xl font-bold mb-4 text-black">Available Courses</h2>
          <div className="grid gap-4">
            {courses.map((course) => (
              <div key={course.id} className="bg-white p-4 rounded shadow border-l-4 border-blue-500 flex justify-between">
                <div>
                  <h3 className="font-bold text-lg text-black">{course.title} <span className="text-sm font-normal text-gray-500">({course.credits} ECTS)</span></h3>
                  <p className="text-gray-600">{course.description}</p>
                  <p className="text-xs text-gray-400 mt-2">Prof: {course.professor?.email || "Unknown"}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => handleEdit(course)} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-sm">Edit</button>
                  <button onClick={() => handleDelete(course.id)} className="bg-red-100 text-red-700 px-3 py-1 rounded text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}