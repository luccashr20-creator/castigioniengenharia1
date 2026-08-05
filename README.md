# Castigioni Pré-Fabricado — Site institucional

Next.js 14 (App Router) + TypeScript + Tailwind CSS, pronto para deploy na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Estrutura

```
app/
  layout.tsx      # fontes da marca (Tactic Sans Extended + Gotham) e metadata
  page.tsx        # monta as seções da home
  globals.css     # base do Tailwind + classes utilitárias (botões, eyebrow, etc.)
  fonts/          # arquivos .otf da identidade visual oficial
components/
  Header.tsx      Hero.tsx      Sobre.tsx     Pilares.tsx
  Processo.tsx    Servicos.tsx  Portfolio.tsx Contato.tsx
  Footer.tsx      Reveal.tsx    # animação de entrada ao rolar (client component)
public/images/    # logo e fotos reais das obras
```

## Conteúdo

Textos, dados de obras e contatos vieram da apresentação comercial e do kit de
marca enviados pelo cliente. Para editar:

- **Cores e fontes**: `tailwind.config.ts`
- **Textos de cada seção**: dentro do próprio componente em `components/`
- **Fotos do portfólio**: substitua os arquivos em `public/images/` mantendo o mesmo nome, ou atualize o caminho em `components/Portfolio.tsx`

## Deploy na Vercel

1. Suba este projeto para um repositório no GitHub (ou GitLab/Bitbucket).
2. Em https://vercel.com, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Next.js automaticamente — não é preciso configurar nada.
4. Clique em **Deploy**. Em ~1 minuto o site estará no ar em um domínio `.vercel.app`,
   com opção de conectar um domínio próprio (ex: castigioni.com.br) depois, em
   **Project Settings → Domains**.

Alternativa via CLI, na pasta do projeto:

```bash
npm install -g vercel
vercel
```
