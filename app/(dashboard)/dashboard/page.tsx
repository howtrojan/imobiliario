import { Card, CardContent } from "@/components/ui/card";
import { Home, FileText, Wallet } from "lucide-react";

export default function Dashboard() {
  const cards = [
    { title: "Imóveis", value: "12", icon: Home },
    { title: "Contratos Ativos", value: "7", icon: FileText },
    { title: "Aluguéis do mês", value: "R$ 18.250,00", icon: Wallet },
    { title: "Inadimplência", value: "3%", icon: Wallet },
  ];
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
        {cards.map((c) => (
          <Card key={c.title}>
            <CardContent className="p-4 flex items-center gap-3">
              <c.icon size={18} />
              <div>
                <div className="text-sm text-neutral-500">{c.title}</div>
                <div className="text-2xl font-bold">{c.value}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
