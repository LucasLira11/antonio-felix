# Antônio Félix — Arquitetura

Site institucional e portfólio de Antônio Félix.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4.

> **Estado atual: versão de demonstração.** Projetos, textos e fotografias são
> provisórios e ilustrativos. Nenhum projeto exibido é obra de Antônio Félix.
> Veja [Publicar com conteúdo real](#publicar-com-conteúdo-real).

A direção de arte (conceito, paleta, tipografia, grade e linguagem fotográfica)
está em [`docs/DIRECAO-DE-ARTE.md`](docs/DIRECAO-DE-ARTE.md).

---

## Rodar localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev          # http://localhost:3000
```

Outros comandos:

```bash
npm run build        # build de produção
npm run start        # serve o build de produção
npm run lint         # ESLint
npm run typecheck    # checagem de tipos
```

## Estrutura

```
src/
  app/                    rotas (App Router)
    page.tsx              página inicial
    projetos/             listagem e página de cada projeto ([slug])
    sobre/ servicos/ contato/ creditos/
    api/contato/          envio do formulário (Resend)
    opengraph-image.tsx   imagem de compartilhamento gerada no build
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.tsx
  content/                ← TODO O CONTEÚDO EDITÁVEL
    site.ts               nome, contatos, navegação, modo de demonstração
    projects.ts           projetos (dados, imagens, ficha técnica)
    home.ts               textos da página inicial
    about.ts              página "Sobre"
    services.ts           serviços e etapas do processo
  components/
    layout/               cabeçalho, rodapé (carimbo), transição de página
    home/ projects/ contact/ ui/
  lib/                    utilidades (URL do site, validação do formulário…)
public/images/            fotografias (projetos/<slug>/NN.jpg, sobre/)
scripts/process-images.mjs  tratamento padrão das fotos
docs/DIRECAO-DE-ARTE.md
```

## Editar conteúdo

Todo o conteúdo fica em `src/content/`. Nenhum texto importante está espalhado
pelos componentes.

### Contatos — `src/content/site.ts`

Preencha `whatsapp`, `email`, `instagram` e `location`. Enquanto um campo for
`null`, o site mostra "a informar" e **não** cria link nem botão para ele.

```ts
whatsapp: "5511999999999",          // DDI + DDD + número, só dígitos
email: "contato@seudominio.com.br",
instagram: "usuario",               // sem @
location: "São Paulo, SP",
```

### Adicionar um projeto — `src/content/projects.ts`

1. Coloque as fotos em `public/images/projetos/<slug>/` (ex.: `00.jpg`, `01.jpg`…).
   Opcional: aplique o tratamento padrão para manter a coerência visual:
   ```bash
   npm run images -- foto-original.jpg public/images/projetos/meu-projeto/00.jpg
   ```
2. Copie um objeto da lista `projects`, troque `slug` e preencha os campos.
   Informe `orientation: "portrait"` ou `"landscape"` em cada imagem — a galeria
   monta a composição editorial a partir disso.
3. Use `demo: false` para projetos reais e não informe `credit` em fotos próprias.

A listagem, a página do projeto, o filtro por categoria, o sitemap e a
navegação "próximo projeto" são gerados automaticamente.

### Página inicial, Sobre e Serviços

- `home.ts`: frase de apresentação, projeto da primeira tela (`featuredProject`),
  projetos em destaque (`selectedProjects`), princípios.
  Trechos entre `*asteriscos*` viram itálico serifado.
- `about.ts`: trajetória, formação, experiência, filosofia, especialidades e
  retrato (`portrait`, em `public/images/sobre/`).
- `services.ts`: a lista atual é **uma estrutura de exemplo** — mantenha apenas
  os serviços realmente prestados e marque `confirmed: true`.

Em cada bloco, `provisional: true` exibe a marcação "provisório"; mude para
`false` ao inserir o texto real.

## Formulário de contato

O formulário só aparece quando o envio está configurado — assim nenhum botão
"finge" funcionar. O envio usa a API da [Resend](https://resend.com) (plano
gratuito suficiente para um site institucional), sem bibliotecas extras.

1. Crie uma conta na Resend e verifique o domínio do site.
2. Defina as variáveis de ambiente (ver `.env.example`):

| Variável             | Descrição                                                 |
| -------------------- | --------------------------------------------------------- |
| `RESEND_API_KEY`     | Chave da API da Resend                                    |
| `CONTACT_TO_EMAIL`   | E-mail que recebe as mensagens                            |
| `CONTACT_FROM_EMAIL` | Remetente verificado, ex.: `Site <contato@dominio.com.br>` |

As páginas são geradas no build: depois de criar ou alterar variáveis, faça um
novo deploy. A rota valida os campos no servidor, descarta envios de robôs
(campo-armadilha) e responde ao remetente via `reply_to`.

## SEO e desempenho

- Metadados por página, Open Graph e Twitter Cards; imagem de compartilhamento
  gerada no build; `sitemap.xml`, `robots.txt`, manifesto e ícones.
- Dados estruturados (`ProfessionalService`) preenchidos a partir de `site.ts`.
- Todas as páginas são pré-renderizadas como estáticas.
- Imagens servidas em AVIF/WebP pelo `next/image`, com `sizes` por layout e
  prioridade na imagem principal.
- Fontes auto-hospedadas via `next/font` (sem requisições ao Google no navegador).
- Animações respeitam `prefers-reduced-motion`; sem JavaScript, todo o conteúdo
  continua visível.
- Lighthouse (página inicial, build local): Acessibilidade 100 · Boas práticas 100 ·
  Desempenho ~90.

**Modo de demonstração e indexação:** enquanto `site.demoMode` for `true`, as
páginas saem com `noindex` (para que conteúdo fictício não seja indexado pelo
Google) e exibem os avisos de conteúdo provisório. Ao publicar o conteúdo real,
mude para `false`.

## Publicar com conteúdo real

Checklist antes de divulgar o site:

- [ ] Substituir os projetos demonstrativos por projetos reais (`demo: false`) e
      apagar as pastas de imagens ilustrativas em `public/images/projetos/`.
- [ ] Preencher contatos em `site.ts`.
- [ ] Inserir retrato e textos reais em `about.ts` (`provisional: false`).
- [ ] Confirmar os serviços em `services.ts` (`confirmed: true`).
- [ ] Revisar os textos de `home.ts` e a `description` em `site.ts`.
- [ ] Configurar o formulário (variáveis da Resend), se desejado.
- [ ] Definir `NEXT_PUBLIC_SITE_URL` com o domínio definitivo.
- [ ] Mudar `site.demoMode` para `false`.

## Deploy na Vercel

O projeto não precisa de configuração especial: a Vercel detecta o Next.js.

1. Em [vercel.com/new](https://vercel.com/new), importe o repositório
   `LucasLira11/antonio-felix` (conecte sua conta do GitHub se necessário).
2. Framework: **Next.js** (detectado). Build: `next build`. Não altere o diretório.
3. Em **Environment Variables**, adicione (opcional nesta fase):
   `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
   Sem `NEXT_PUBLIC_SITE_URL`, o site usa automaticamente o domínio de produção da Vercel.
4. Clique em **Deploy**. Cada push na branch principal gera um novo deploy de
   produção; cada outra branch ou pull request gera uma prévia.
5. Domínio próprio: **Settings → Domains**, adicione o domínio e siga as
   instruções de DNS. Depois atualize `NEXT_PUBLIC_SITE_URL` e faça redeploy.

## Créditos e licenças

- Fotografias ilustrativas: [Unsplash](https://unsplash.com) (Licença Unsplash),
  listadas em `/creditos`. Não retratam obras de Antônio Félix.
- Fontes: Instrument Serif, Archivo e IBM Plex Mono — SIL Open Font License.
