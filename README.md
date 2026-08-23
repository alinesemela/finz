# FinZ.ai — Educador Financeiro

O FinZ.ai ajuda pessoas a organizar objetivos financeiros de forma simples e prática.

## Telas da aplicação

### Tema claro e tema escuro

<p align="center">
  <img src="./public/tema-claro.png.png" alt="Tela inicial do FinZ.ai no tema claro" width="48%" />
  <img src="./public/tema-escuro.png.png" alt="Tela inicial do FinZ.ai no tema escuro" width="48%" />
</p>

### Histórico de simulações

<p align="center">
  <img src="./public/historico.png.png" alt="Página de histórico de simulações" width="80%" />
</p>

### Resultado da simulação

<p align="center">
  <img src="./public/resultado.png.png" alt="Página de resultado com insight financeiro e chat" width="80%" />
</p>

## O que o projeto faz

- Coleta renda, custos fixos, gastos com lazer e objetivo financeiro.
- Calcula quanto sobra por mês e quanto é necessário guardar para atingir a meta.
- Gera um insight financeiro personalizado com IA.
- Permite fazer perguntas sobre cada simulação.
- Salva simulações e conversas no navegador para consulta posterior.

## Como executar a aplicação

1. Instale o [Node.js](https://nodejs.org/).
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo `.env` na raiz do projeto e informe sua chave da API Gemini:

   ```env
   VITE_GEMINI_API_KEY=sua_chave_aqui
   VITE_GEMINI_MODEL=gemini-3.6-flash
   ```

4. Inicie a aplicação:

   ```bash
   npm run dev
   ```

5. Abra o endereço mostrado no terminal, normalmente `http://localhost:5173`.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Codex
- React Router
- Tailwind CSS
- Lucide React
- Google Gemini API
- LocalStorage do navegador

## Melhorias implementadas

- Separação entre economia mensal disponível e o valor mensal necessário para a meta.
- Histórico responsivo com detalhes e exclusão de simulações.
- Chat integrado ao insight financeiro, com carregamento, erro e rolagem automática.
- Simulações e conversas persistidas no `localStorage`.
- IA recebe dados da simulação, insight e histórico da conversa para responder com contexto.

## Fluxo principal

1. O usuário preenche os dados financeiros e define uma meta.
2. O FinZ calcula a economia mensal disponível e o valor necessário para alcançá-la.
3. A IA gera o diagnóstico e plano de ação.
4. O usuário conversa com a IA sobre aquela simulação.
5. A simulação fica salva no histórico e pode ser aberta ou excluída.

## Aprendizados do desafio

Durante o desenvolvimento, pratiquei formulários em etapas, rotas com React Router, cálculos financeiros, integração com IA, persistência com `localStorage`, estados de carregamento/erro e responsividade com Tailwind CSS.

## Comandos úteis

```bash
npm run build
npm run lint
npm run preview
```
