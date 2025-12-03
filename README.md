ERP Imobiliário (Locação e Vendas) – Next.js + Firebase

Stack:
- Next.js (App Router, RSC) + TypeScript
- Tailwind CSS + componentes no estilo shadcn/ui
- Firebase Authentication, Firestore e Storage

Arquitetura:
- Pastas em `app/` seguindo: `(auth)`, `(dashboard)`, `(portal)`
- Serviços em `lib/` (`firebase.ts`, `repos/*`)
- Tipos fortes em `types/`

Configuração Firebase:
1. Crie um projeto no Firebase e ative Authentication (e-mail/senha), Firestore e Storage
2. Copie as chaves Web para `.env.local` baseado em `.env.example`
3. (Opcional) Publique `firebase/firestore.rules` nas regras do Firestore

Variáveis de ambiente (`.env.local`):
```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_EXTERNAL_PAYMENT_URL_BASE=https://example.com/cobrancas/
```

Rodar local:
```
npm install
npm run dev
```
Abrir `http://localhost:3000`.

Deploy (Vercel):
- Configure as variáveis de ambiente no projeto Vercel
- Faça deploy pelo dashboard ou via `vercel` CLI

Diretrizes de uso:
- Login/cadastro em `app/(auth)/login` e `app/(auth)/register`
- Navegação por sidebar: Dashboard, Imóveis, Contratos, Financeiro, Proprietários, Inquilinos, CRM, Configurações
- Portais: `/owner` e `/tenant`

Próximos passos:
- Integrar regras de permissão por `role`
- Implementar geração automática de cobranças (Cloud Functions)
- Conectar tabelas às coleções do Firestore
