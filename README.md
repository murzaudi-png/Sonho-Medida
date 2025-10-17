# Sonho à Medida — Starter Repo

Este pacote contém um **starter scaffold** pronto para subir para o GitHub e abrir num Codespace. Inclui instruções passo-a-passo para gerar o repositório completo usando ferramentas gratuitas (Codespaces + Codeium/Copilot) e os ficheiros iniciais essenciais: `.env.example`, `Dockerfile`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/seed.ts`, `.github/workflows/ci.yml`, e o `prompt-for-codex-compact.txt`.

> Este _starter_ não é a aplicação completa gerada automaticamente — é o **ponto de partida** necessário para pedires ao Codex/Copilot/Codeium que gere o resto do código com base no prompt detalhado incluído.
---

## Conteúdo do pacote
- `prompt-for-codex-compact.txt` — prompt compacto pronto a colar no Codex/Copilot/Codeium.
- `.env.example` — variáveis de ambiente necessárias.
- `Dockerfile` e `docker-compose.yml` — configuração para desenvolvimento local com Postgres.
- `prisma/schema.prisma` e `prisma/seed.ts` — schema inicial e seed script.
- `.github/workflows/ci.yml` — workflow básico para CI (lint/test/build).
- `package.json` — scripts úteis para desenvolvimento.
- `src/` — esqueleto de pastas para a app Next.js (placeholders).
- `LEGAL/Livro-Reclamacoes-PT.md` — texto legal obrigatório (Livro de Reclamações) e QR code info.

---

## Passo-a-passo para usar este starter (detalhado)

### 1) Criar repositório no GitHub
1. Cria um novo repositório no GitHub (ex.: `sonho-a-medida`). Marques como público ou privado conforme preferires.
2. Faz **upload** de todo o conteúdo deste pacote para o repositório (podes arrastar e soltar no UI doGitHub ou usar `git` local).

### 2) Abrir no Codespaces (ou VS Code local)
- No GitHub: `Code -> Codespaces -> Create codespace on main`.
- Ou clona localmente: `git clone <repo-url>` e abre no VS Code.

### 3) Usar Copilot / Codeium / Code Generator
- Abre `prompt-for-codex-compact.txt` e copia todo o conteúdo.
- Pede ao Copilot Chat / Codeium para gerar ficheiros com base no prompt — faz isto em etapas conforme os commits sugeridos no prompt:
  1. `feat: scaffold nextjs app` — criar estrutura Next.js + Tailwind.
  2. `feat: prisma schema` — adicionar Prisma e migrations.
  3. `feat: stripe integration` — adicionar handlers básicos e webhooks stub.
  4. `feat: admin panel` — panel admin básico.
  5. `test: add jest config`
  6. `chore: initial fullstack Sonho à Medida app scaffold`

> Se usares Codeium, pede para "generate files" por cada passo. Revisar e commitar frequentemente.

### 4) Variáveis de ambiente
Preenche `.env` local com base em `.env.example` e as tuas keys (Stripe test keys, DATABASE_URL, NEXTAUTH_SECRET, SENDGRID_API_KEY, etc.). Nunca comitares `.env` reais.

### 5) Executar localmente com Docker
```bash
docker-compose up -d
# depois, no host (ou no codespace)
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

### 6) Configurar Stripe (modo teste)
- Cria conta Stripe gratuita e obtém `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY` e `STRIPE_WEBHOOK_SECRET` (usando ngrok/localtunnel para testes locais).
- Insere as keys no `.env`.
- Configura webhooks: `checkout.session.completed`, `invoice.payment_succeeded`, `customer.subscription.updated`.

### 7) Deploy (opções)
- **Vercel**: conectar repositório, definir env vars no dashboard, deploy automático.
- **Docker**: push para container registry e deploy em provider (DigitalOcean, Render, etc.).

---

## Ficheiros incluídos neste pacote
Lista breve e propósito. Para detalhes, abre cada ficheiro neste repositório.
