import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

export default function CrmPage() {
  return (
    <section className="p-6">
      <PageHeader title="CRM" />
      <Card className="mt-4">
        <CardContent>
          <p className="text-sm text-neutral-600">Leads, visitas e propostas.</p>
        </CardContent>
      </Card>
    </section>
  );
}
