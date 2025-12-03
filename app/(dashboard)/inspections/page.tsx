"use client";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";

export default function InspectionsPage() {
  return (
    <section className="p-6">
      <PageHeader title="Vistorias">
        <Button>Novo Checklist</Button>
      </PageHeader>
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Imóvel</TH>
                <TH>Tipo</TH>
                <TH>Data</TH>
                <TH>Responsável</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              <TR>
                <TD colSpan={5}><div className="text-center text-neutral-500">Nenhuma vistoria</div></TD>
              </TR>
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
