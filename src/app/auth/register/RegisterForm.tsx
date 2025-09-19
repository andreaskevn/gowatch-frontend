"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Mail, Lock, User } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterForm() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await apiFetch("/auth/register", {
                method: "POST",
                body: JSON.stringify({ name, email, password }),
            });
            router.push("/auth/login");
        } catch (err: any) {
            setError(err.message || "Login gagal");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-screen items-center justify-center bg-gray-100 px-4 text-black"
        >
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
            >
                <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
                    Welcome
                </h2>

                {error && (
                    <p className="mb-4 rounded-lg bg-red-100 p-2 text-center text-sm text-red-600">
                        {error}
                    </p>
                )}

                <div className="mb-4">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Name
                    </label>
                    <div className="flex items-center rounded-lg border bg-gray-50 px-3 focus-within:border-blue-500">
                        <User className="h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-transparent p-2 outline-none"
                            required
                        />
                    </div>
                </div>
                <div className="mb-4">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <div className="flex items-center rounded-lg border bg-gray-50 px-3 focus-within:border-blue-500">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent p-2 outline-none"
                            required
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <div className="flex items-center rounded-lg border bg-gray-50 px-3 focus-within:border-blue-500">
                        <Lock className="h-5 w-5 text-gray-400" />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent p-2 outline-none"
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-blue-600 p-3 text-white transition hover:bg-blue-700 disabled:opacity-70"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <a
                        href="/auth/login"
                        className="font-medium text-blue-600 hover:underline"
                    >
                        Login here
                    </a>
                </p>
            </form>
        </motion.div>
    );
}
