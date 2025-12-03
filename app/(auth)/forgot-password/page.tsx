"use client";
import { sendPasswordResetEmail } from "firebase/auth";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { auth } from "@/lib/firebase";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({ email: z.string().email("E-mail inválido") });

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) });
  async function onSubmit(values: z.infer<typeof schema>) {
    await sendPasswordResetEmail(auth, values.email);
  }
  return (
    <div className="max-w-sm mx-auto p-6">
      <h1 className="text-xl font-semibold mb-4">Recuperar senha</h1>
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-sm">E-mail</label>
          <Input type="email" {...register("email")} />
          {formState.errors.email?.message && (
            <p className="text-xs text-red-600">{formState.errors.email.message.toString()}</p>
          )}
        </div>
        <Button type="submit">Enviar link</Button>
      </form>
    </div>
  );
}

