"use client";
import { useState, useContext } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { AuthContext } from "../app/context/AuthContext";

export default function RegisterForm({ roleName }: { roleName: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        roleName,
      });

      // Auto-login after successful registration
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      if (!res?.data?.token) throw new Error("No token returned after login");
      login(res.data.token);
      const role = res.data?.user?.role || roleName;
      router.push(`/${role.toLowerCase()}/dashboard`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      alert("Registration failed: " + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="p-8 bg-white shadow-lg rounded-xl w-96 space-y-4">
        <h2 className="text-2xl font-bold text-center">Register as {roleName}</h2>
        <input
          type="text"
          placeholder="Full name"
          className="w-full p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          {loading ? "Registering..." : `Register as ${roleName}`}
        </button>
      </form>
    </div>
  );
}
