"use client";
import { useCompany } from "@/components/providers/CompanyProvider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

export default function SettingsPage() {
  const { companyId, setCompanyId } = useCompany();
  return (
    <section className="p-6">
      <PageHeader title="Configurações" />
      <Card className="mt-4 max-w-md">
        <CardContent>
          <label className="text-sm">companyId</label>
          <Input value={companyId} onChange={(e) => setCompanyId(e.target.value)} />
          <div className="text-xs text-neutral-500 mt-2">Persistido em localStorage</div>
          <div className="mt-3"><Button variant="outline">Salvar</Button></div>
        </CardContent>
      </Card>
    </section>
  );
}
