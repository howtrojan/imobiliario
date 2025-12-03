"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { doc, setDoc } from "firebase/firestore";

const schema = z.object({
  companyId: z.string().min(1, "Empresa é obrigatório"),
  nome: z.string().min(2, "Nome inválido"),
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Mínimo de 6 caracteres"),
});

export default function RegisterPage() {
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
  async function onSubmit(values: z.infer<typeof schema>) {
    const cred = await createUserWithEmailAndPassword(auth, values.email, values.password);
    await setDoc(doc(db, "users", cred.user.uid), {
      id: cred.user.uid,
      companyId: values.companyId,
      nome: values.nome,
      email: values.email,
      role: "admin",
      createdAt: Date.now(),
    });
    window.location.href = "/dashboard";
  }
  return (
    <div className="max-w-sm mx-auto p-6">
      <h1 className="text-xl font-semibold mb-4">Cadastrar</h1>
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-sm">Empresa (companyId)</label>
          <Input {...register("companyId")} />
        </div>
        <div>
          <label className="text-sm">Nome</label>
          <Input {...register("nome")} />
        </div>
        <div>
          <label className="text-sm">E-mail</label>
          <Input type="email" {...register("email")} />
        </div>
        <div>
          <label className="text-sm">Senha</label>
          <Input type="password" {...register("password")} />
        </div>
        <Button type="submit">Cadastrar</Button>
      </form>
    </div>
  );
}
