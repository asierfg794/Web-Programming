"use client";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-blue-800 p-4 text-white flex justify-between items-center">
      <h1 className="text-xl font-bold">University Manager</h1>
      <div>
        {session ? (
          <div className="flex gap-4 items-center">
            <span>Hello, {session.user?.email}</span>
            <button onClick={() => signOut()} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </div>
        ) : (
          <span>Not authenticated</span>
        )}
      </div>
    </nav>
  );
}