"use(client)";
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister) {
      // Registro simple
      await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify({ email, password, name: "Professor" }),
        headers: { "Content-Type": "application/json" }
      });
      alert("Account created! Please sign in.");
      setIsRegister(false);
    } else {
      // Login
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) alert("Invalid credentials");
      else router.push("/");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4">{isRegister ? "Register" : "Login"}</h1>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 border rounded text-black"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded text-black"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          {isRegister ? "Sign Up" : "Sign In"}
        </button>
        <p className="mt-4 text-sm text-center text-blue-500 cursor-pointer" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Already have an account? Login" : "No account? Register"}
        </p>
      </form>
    </div>
  );
}