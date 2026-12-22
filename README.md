# Vivian Azevedo — Nutricionista em Salvador e online

Site institucional de Vivian Azevedo (@vivianazevedonutri),
nutricionista em Salvador (BA) e online, com foco em emagrecimento
sustentável e o Programa Emagreça e Permaneça (fatos do perfil do
Instagram). CRN e endereço do consultório não constam no perfil — não
foram inventados.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta verde-petróleo profundo, menta, vinho/bordô e marfim (das fotos
dela: conjunto verde-menta, blusa vinho, folhagem e parede de tijolo
areia) e monograma VA. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- **WhatsApp NÃO confirmado:** o perfil aponta os agendamentos para
  linktr.ee/vivianazevedonutricionista, mas o número exato não pôde ser
  confirmado seguindo o link. Os CTAs levam ao link da bio (ver TODO
  em `lib/site.ts`).
- Pendências antes de divulgar: confirmar com a profissional o
  WhatsApp, o CRN, o endereço do atendimento presencial em Salvador,
  horários e detalhes do Programa Emagreça e Permaneça. Nenhum desses
  dados foi inventado.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
