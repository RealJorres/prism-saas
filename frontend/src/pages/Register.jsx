import React, { useState } from "react";
import api from "../api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      await api.post("/auth/register", { email, password });
      alert("Registered — please login");
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert("Register failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-900 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-6">Create account</h2>
        <form onSubmit={submit} className="space-y-4">
          <input className="input input-bordered w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input type="password" className="input input-bordered w-full" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary w-full">Register</button>
        </form>
      </div>
    </div>
  );
}
