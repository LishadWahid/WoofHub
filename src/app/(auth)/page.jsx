"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isLogin) {
            const res = await signIn("credentials", { redirect: false, email, password });
            if (res?.ok) router.push("/");
            else alert("Invalid credentials");
        } else {
            try {
                const BACK = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "http://localhost:4000";
                await axios.post(`${BACK}/auth/register`, { email, password, name: email.split("@")[0] });
                // after register, auto sign-in via credentials
                const r = await signIn("credentials", { redirect: false, email, password });
                if (r?.ok) router.push("/");
            } catch (err) {
                alert(err?.response?.data?.message || err.message);
            }
        }
    };

    const handleGoogle = async () => {
        await signIn("google", { callbackUrl: "/" });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-amber-50">
            <div className="bg-white shadow-lg rounded-3xl p-10 w-full max-w-md">
                <h2 className="text-3xl font-bold text-amber-800 text-center mb-6">{isLogin ? "Login" : "Register"}</h2>

                <button onClick={handleGoogle} className="w-full flex items-center justify-center gap-2 mb-6 px-4 py-2 border rounded-xl hover:shadow-md transition-all">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" className="w-5 h-5" /> Continue with Google
                </button>

                <div className="flex items-center my-4">
                    <hr className="flex-1 border-gray-300" /><span className="mx-3 text-gray-400">or</span><hr className="flex-1 border-gray-300" />
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-amber-300" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-amber-300" />
                    <button type="submit" className="w-full py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-xl shadow-md">{isLogin ? "Login" : "Register"}</button>
                </form>

                <p className="text-center text-gray-500 mt-4">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <button onClick={() => setIsLogin(!isLogin)} className="text-amber-700 font-semibold hover:underline">{isLogin ? "Register" : "Login"}</button>
                </p>
            </div>
        </div>
    );
}
