"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    localStorage.setItem("userEmail", email || "demo@imobiliaria.com");
    window.location.href = "/dashboard";
  }
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="relative hidden md:block bg-gradient-to-br from-sky-500 via-indigo-500 to-fuchsia-500">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <img src="/logo.svg" alt="Logo" className="mx-auto mb-4 h-10" />
            <div className="text-2xl font-semibold">ERP Imobiliário</div>
            <div className="text-sm opacity-90">Administre locações e vendas com eficiência</div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center bg-neutral-50 dark:bg-black">
        <div className="w-[95%] max-w-sm rounded-md border bg-white dark:bg-neutral-900 p-6 shadow-sm">
          <div className="text-center mb-4">
            <img src="/logo.svg" alt="Logo" className="mx-auto mb-2 h-8 md:hidden" />
            <div className="text-xl font-semibold">Acesse sua conta</div>
          </div>
          <form className="space-y-3" onSubmit={onSubmit}>
            <div>
              <label className="text-sm">E-mail</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="text-sm">Senha</label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full">Entrar</Button>
            <div className="text-xs text-neutral-500 text-center">Ambiente de demonstração</div>
          </form>
        </div>
      </div>
    </div>
  );
}
