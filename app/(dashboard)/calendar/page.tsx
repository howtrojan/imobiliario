"use client";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

export default function CalendarPage() {
  return (
    <section className="p-6">
      <PageHeader title="Agenda" />
      <Card className="mt-4">
        <CardContent>
          <div className="text-sm text-neutral-600">Calendário de visitas e tarefas (demo)</div>
        </CardContent>
      </Card>
    </section>
  );
}
