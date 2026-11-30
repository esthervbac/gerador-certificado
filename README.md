# 🎓 Gerador de Certificados

Aplicação web desenvolvida em **Angular 22** para criação, visualização e exportação de certificados personalizados. O sistema permite cadastrar o nome do participante, adicionar múltiplas atividades realizadas, gerar um identificador único para cada certificado e baixá-lo como imagem diretamente pelo navegador.
Realizado durante o curso de introdução ao Angular no RocketSeat.

![Preview do Projeto](./preview.png)

---

## Acessar site

Acesse pelo link: https://gerador-certificado-olive.vercel.app/

---

## 🚀 Funcionalidades

- **Cadastro de Certificados:** Formulário dinâmico para inserção do nome do participante e lista de atividades concluídas, com validação de campos.
- **Identificação Única:** Geração automática de IDs exclusivos (`UUID`) para cada certificado emitido.
- **Visualização Dinâmica:** Roteamento dedicado para exibição detalhada do certificado gerado.
- **Exportação como Imagem:** Conversão do certificado renderizado em HTML para imagem PNG/JPEG utilizando `html2canvas`.
- **Interface Responsiva:** Layout estruturado com **Bootstrap 5** e estilos customizados.

---

## 🛠️ Tecnologias Utilizadas

- **[Angular](https://angular.dev/) (`^22.3.0`)** — Framework principal da aplicação (Standalone Components, Router e Forms)
- **[TypeScript](https://www.typescriptlang.org/) (`~6.0.2`)** — Tipagem estática e estruturação do código
- **[Bootstrap](https://getbootstrap.com/) (`^5.3.9`)** — Estilização e sistema de grid responsivo
- **[html2canvas](https://html2canvas.hertzen.com/) (`^1.4.1`)** — Captura e download do certificado como imagem
- **[UUID](https://github.com/uuidjs/uuid) (`^14.0.3`)** — Geração de identificadores únicos
- **[RxJS](https://rxjs.dev/) (`~7.8.0`)** — Programação reativa
- **[Vitest](https://vitest.dev/) (`^5.0.0`) & [JSDOM](https://github.com/jsdom/jsdom) (`^31.0.0`)** — Ambiente e executor de testes unitários
- **[Prettier](https://prettier.io/) (`^3.8.1`)** — Padronização e formatação de código

---

## 📂 Estrutura do Projeto

```text
gerador-certificado/
├── public/                 # Arquivos estáticos públicos
├── src/
│   ├── app/
│   │   ├── components/     # Componentes reutilizáveis (botões, navbar, etc.)
│   │   ├── interfaces/     # Interfaces e modelos TypeScript (Certificado)
│   │   ├── pages/          # Páginas da aplicação (Formulário, Listagem, Certificado)
│   │   ├── services/       # Serviços de gerenciamento de estado e dados
│   │   ├── app.config.ts   # Configurações globais e providers (Router)
│   │   ├── app.routes.ts   # Definição das rotas da aplicação
│   │   └── app.ts          # Componente raiz
│   ├── index.html          # Arquivo HTML principal
│   ├── main.ts             # Ponto de entrada da aplicação
│   └── styles.css          # Estilos globais
├── angular.json            # Configurações do Angular CLI
├── package.json            # Dependências e scripts do projeto
└── preview.png             # Imagem de pré-visualização para o README
```

---

## ⚙️ Como Executar Localmente

Pré-requisitos

- Node.js instalado (recomendado versão LTS)
- npm (10.9.8 ou superior)

Passo a passo

1. Clone o repositório:
   `git clone https://github.com/esthervbac/gerador-certificado.git`

2. Acesse a pasta do projeto:
   `cd gerador-certificado `

3. Instale as dependências:
   `npm install`

4. Inicie o servidor de desenvolvimento:
   `npm start`

5. Acesse `http://localhost:4200/` no seu navegador.
