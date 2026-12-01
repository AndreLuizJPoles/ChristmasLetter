# Carta de Natal para o Papai Noel

Aplicação web em português (pt-BR) para escrever uma carta de Natal, escolher um tema festivo e receber uma resposta personalizada do Papai Noel na hora.

## Privacidade e LGPD

O projeto foi desenhado para não coletar dados pessoais:

- A carta fica salva somente no `localStorage` do navegador do usuário.
- Nenhum dado é enviado para servidores, APIs externas ou bancos de dados.
- Não há analytics, cookies de rastreamento ou carregamento de fontes externas.
- O formulário pede apenas um nome ou apelido opcional (sem nome completo, endereço, cidade, escola, idade ou e-mail).
- Na tela de resposta, o botão "Apagar minha carta" remove os dados salvos localmente na hora.

## Funcionalidades

- Página inicial (`/`) com apresentação, aviso de privacidade e acesso rápido para resposta já salva.
- Formulário (`/carta`) com nome opcional (até 30 caracteres), seleção de 4 temas visuais (Neve, Polo Norte, Ceia e Estrela), até 3 presentes pré-definidos e texto livre de até 500 caracteres com contador.
- Resposta (`/resposta`) com carimbo "Recebido no Polo Norte" e data de envio, texto gerado localmente conforme tema e escolhas, cópia para a área de transferência, download como imagem PNG via Canvas API e exclusão imediata.

## Stack

- Next.js 14 (App Router) e React 18
- TypeScript
- Tailwind CSS, Radix UI e componentes estilo Shadcn UI
- React Hook Form e Zod
- Lucide React

## Como rodar localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra `http://localhost:3000` no navegador.

Para gerar a build de produção:

```bash
npm run build
```
