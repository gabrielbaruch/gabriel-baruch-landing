# Landing page — Gabriel Baruch | Corretor de Imóveis

Next.js 15 (App Router) · TypeScript · Tailwind CSS. Sem banco de dados; leads são enviados ao WhatsApp via URL.

## Antes de publicar
Edite **`src/config/site.ts`**:
- `contact.whatsapp` — número com DDI+DDD, só dígitos (ex.: `5513999999999`)
- `contact.instagram` — usuário sem @ (o ícone só aparece quando preenchido)
- `images.portrait` — coloque sua foto em `public/` (ex.: `/gabriel.jpg`)
- `images.*` — troque as imagens ilustrativas por fotos próprias, se quiser
- `url` — ou defina `NEXT_PUBLIC_SITE_URL` na Vercel com a URL final

## Comandos
```bash
npm install
npm run dev        # http://localhost:3000
npm test           # testes (Vitest)
npm run build      # build de produção
```

## Estrutura
- `src/config/site.ts` — dados e contatos centralizados
- `src/lib/whatsapp.ts` — URL, máscara/validação de telefone, mensagem estruturada
- `src/components/forms/` — definição, validação e modal dos formulários
- `src/components/sections/` — seções da página
- `src/app/` — layout, SEO, Open Graph, robots, sitemap

## Deploy (Vercel)
1. Suba o repositório no GitHub.
2. Em vercel.com → *Add New Project* → importe o repositório (detecta Next.js automaticamente).
3. (Opcional) defina `NEXT_PUBLIC_SITE_URL`.
