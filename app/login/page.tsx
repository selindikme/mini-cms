"use client";

import { useState } from "react";

import { signIn } from "@/lib/auth-client";

export default function LoginPage() {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function handleLogin() {

    const data = await signIn.email({

      email,

      password,

    });

    console.log(data);

    if (data.data) {

      window.location.href = "/dashboard";

    }

  }

  return (

    <main className="min-h-screen flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 space-y-6">

        <div>

          <h1 className="text-3xl font-bold">

            Admin Login

          </h1>

          <p className="mt-2 text-zinc-400">

            Sign in to dashboard

          </p>

        </div>

        <input

          value={email}

          onChange={(e) => setEmail(e.target.value)}

          placeholder="Email"

          className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none"

        />

        <input

          type="password"

          value={password}

          onChange={(e) => setPassword(e.target.value)}

          placeholder="Password"

          className="w-full rounded-xl border border-white/10 bg-black/30 p-4 outline-none"

        />

        <button

          type="button"

          onClick={handleLogin}

          className="w-full rounded-xl bg-white px-5 py-3 font-semibold text-black"

        >

          Sign In

        </button>

      </div>

    </main>

  );

}