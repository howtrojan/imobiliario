"use client";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/PageHeader";
import { Table, THead, TR, TH, TBody, TD } from "@/components/ui/table";

export default function DimobPage() {
  return (
    <section className="p-6">
      <PageHeader title="DIMOB / Informes" />
      <Card className="mt-4">
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Ano</TH>
                <TH>Proprietário</TH>
                <TH>Inquilino</TH>
                <TH>Imóvel</TH>
                <TH>Total pago</TH>
              </TR>
            </THead>
            <TBody>
              <TR>
                <TD colSpan={5}><div className="text-center text-neutral-500">Sem dados</div></TD>
              </TR>
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
