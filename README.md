<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:8957E5,100:0D1117&height=190&section=header&text=FinZ.ai&fontSize=55&fontColor=ffffff&fontAlignY=38&desc=Seu%20futuro%20financeiro%20come%C3%A7a%20com%20planejamento&descAlignY=60&descSize=15"/>

### 💜 Educação financeira com tecnologia e inteligência artificial.

Uma aplicação que transforma objetivos financeiros em simulações personalizadas, combinando cálculos determinísticos e inteligência artificial.

<br>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)

<br>

[🎥 Demonstração](https://www.youtube.com/watch?v=jPzx6-ru_1k) • [💻 Repositório](https://github.com/alinesemela/finz)

</div>

---

## 📌 Sobre o projeto

O **FinZ.ai** é um educador financeiro desenvolvido para ajudar pessoas a compreender sua realidade financeira e planejar objetivos de maneira mais consciente.

A aplicação permite informar renda, despesas, gastos variáveis e metas financeiras. Com essas informações, realiza cálculos para identificar possibilidades de economia e apresenta um diagnóstico complementado por inteligência artificial.

O projeto nasceu da proposta de unir desenvolvimento web, educação financeira e inteligência artificial em uma solução prática e acessível.

## 🎯 Objetivo

Facilitar o planejamento financeiro pessoal por meio de simulações personalizadas, cálculos automatizados e orientações apresentadas em linguagem acessível.

## ✨ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 📝 Simulação financeira | Questionário dividido em etapas para coleta de informações. |
| 💰 Cálculos financeiros | Cálculo da economia mensal disponível. |
| 🎯 Planejamento de metas | Identificação do valor necessário para alcançar um objetivo. |
| 🤖 Diagnóstico com IA | Geração de insights financeiros utilizando Gemini. |
| 💬 Chat inteligente | Conversação contextual sobre a simulação. |
| 📚 Histórico | Consulta e exclusão de simulações anteriores. |
| 💾 Persistência local | Armazenamento das informações no navegador. |
| 🌙 Temas | Alternância entre modo claro e escuro. |

## 🎥 Demonstração do projeto

Conheça o funcionamento do FinZ.ai e veja como a aplicação utiliza cálculos financeiros e inteligência artificial para auxiliar no planejamento financeiro pessoal.

<div align="center">

<a href="https://www.youtube.com/watch?v=jPzx6-ru_1k">
  <img src="https://img.youtube.com/vi/jPzx6-ru_1k/maxresdefault.jpg" width="85%" alt="Demonstração do FinZ.ai no YouTube"/>
</a>

### ▶️ Clique na imagem para assistir à demonstração completa!

</div>

## 🖥️ Telas da aplicação

### Tema escuro

![FinZ tema escuro](./public/tema-escuro.png.png)

### Tema claro

![FinZ tema claro](./public/tema-claro.png.png)

### Resultado da simulação

![Resultado FinZ](./public/resultado.png.png)

### Histórico de simulações

![Histórico FinZ](./public/historico.png.png)

## ⚙️ Como funciona

O funcionamento da aplicação combina processamento local e inteligência artificial.

```text
       USUÁRIO
          |
          ▼
   FORMULÁRIO EM ETAPAS
          |
          ▼
   COLETA DE INFORMAÇÕES
          |
          ▼
      LOCALSTORAGE
          |
          ├───────────────┐
          ▼               ▼
    CÁLCULOS          GOOGLE GEMINI
   FINANCEIROS             |
          |                ▼
          |           INSIGHTS
          |                |
          └───────┬────────┘
                  |
                  ▼
          RESULTADO FINAL
                  |
                  ▼
          HISTÓRICO E CHAT
```

**Diferencial técnico:** os cálculos financeiros são realizados por funções próprias da aplicação. A inteligência artificial é utilizada para interpretar o cenário e apresentar orientações, não para determinar os resultados matemáticos.

## 🛠️ Tecnologias utilizadas

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Lucide React

### Inteligência artificial

- Google Gemini API
- Prompts estruturados
- Respostas em formato JSON
- Validação das respostas da IA

### Persistência e testes

- LocalStorage
- Node.js Test Runner
- TypeScript
- ESLint
- Prettier

## 📂 Estrutura do projeto

```text
finz/
│
├── public/
│   ├── historico.png.png
│   ├── resultado.png.png
│   ├── tema-claro.png.png
│   └── tema-escuro.png.png
│
├── src/
│   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── features/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── main.tsx
│   └── router.tsx
│
├── tests/
│   └── finz.test.ts
│
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🧠 Conceitos técnicos aplicados

- Componentização e reutilização de interfaces.
- Hooks personalizados.
- Separação de responsabilidades.
- Tipagem com TypeScript.
- Gerenciamento de estados.
- Manipulação de dados com LocalStorage.
- Integração com API externa.
- Tratamento de erros.
- Validação de respostas estruturadas.
- Testes automatizados de funções financeiras.

## 🚀 Como executar o projeto

### 1. Pré-requisitos

- Node.js
- npm
- Git

### 2. Clone o repositório

```bash
git clone https://github.com/alinesemela/finz.git
```

### 3. Entre na pasta

```bash
cd finz
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto.

```env
VITE_GEMINI_API_KEY=sua_chave
VITE_GEMINI_MODEL=gemini-3.6-flash
```

**Segurança:** não compartilhe sua chave de API nem publique o arquivo `.env`. Como a integração atual é realizada diretamente pelo frontend, a chave pode ficar exposta no código disponibilizado ao navegador. Para produção, recomenda-se migrar a chamada da IA para um backend seguro.

### 6. Execute a aplicação

```bash
npm run dev
```

Acesse:

```text
http://localhost:5173
```

## 🧪 Testes automatizados

Execute os testes:

```bash
npm test
```

Os testes contemplam:

- Formatação e conversão de moedas.
- Cálculos financeiros.
- Cálculo de valores mensais.
- Diagnósticos orçamentários.
- Formatação de prazos.
- Validação de respostas da inteligência artificial.

## 🔗 Rotas da aplicação

| Rota | Funcionalidade |
|---|---|
| `/` | Nova simulação financeira |
| `/resultado/:id` | Resultado da simulação |
| `/historico` | Histórico de simulações |
| `/chat/:id` | Conversa relacionada à simulação |

## 🔐 Privacidade

As simulações e conversas são armazenadas localmente no navegador, por meio do LocalStorage.

A limpeza dos dados do site pode remover essas informações.

A integração atual com Gemini utiliza uma chave configurada por variável de ambiente no frontend. A utilização em produção exige uma camada de backend para proteção dessa credencial.

## 👩‍💻 Desenvolvedora

**Aline Semela**

Desenvolvedora em formação, interessada em desenvolvimento de software, automação de processos e inteligência artificial.

[![GitHub](https://img.shields.io/badge/GitHub-Aline_Semela-181717?style=for-the-badge&logo=github)](https://github.com/alinesemela)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aline_Semela-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/aline-semela/)

---

<div align="center">

### 💜 FinZ.ai

Desenvolvido com tecnologia, criatividade e propósito.

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:8957E5,100:0D1117&height=100&section=footer"/>

</div>
