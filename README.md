# FinZ.ai — Educador Financeiro

O FinZ.ai ajuda a transformar uma meta financeira em um plano mensal simples. A pessoa informa renda, gastos, objetivo e prazo; o app calcula se o plano cabe no orçamento e usa o Gemini para criar um diagnóstico em linguagem acessível.

## Demonstração

[Assista à demonstração do FinZ.ai no YouTube](https://youtu.be/jPzx6-ru_1k)

[![Demonstração do FinZ.ai](https://img.youtube.com/vi/jPzx6-ru_1k/maxresdefault.jpg)](https://youtu.be/jPzx6-ru_1k)

## Como a aplicação funciona

```text
Formulário em etapas
        │
        ▼
Registro salvo no localStorage (id único)
        │
        ├──► Página de resultado: cálculos determinísticos no navegador
        │
        └──► Gemini: insight em JSON e respostas do chat
                    │
                    ▼
            Insight e conversa salvos no mesmo registro
```

1. O formulário coleta idade, renda, gastos fixos, lazer, onde há desperdício, meta, valor e prazo.
2. Ao concluir, `useSimulationStorage` cria um registro com UUID e o armazena em `localStorage` na chave `simulation-data`.
3. A rota `/resultado/:id` recupera esse registro e calcula:
   - economia mensal disponível = renda − gastos fixos − lazer;
   - valor necessário por mês = valor da meta ÷ prazo em meses.
4. O card de insight cria um prompt com os dados, chama a API Gemini e persiste a resposta estruturada no registro.
5. Perguntas do chat incluem o insight e o histórico da conversa para preservar o contexto. As mensagens também ficam persistidas no navegador.

> Os cálculos apresentados pelo resultado não dependem da IA. A IA é usada apenas para explicar o cenário e responder às perguntas.

## Estrutura do código

| Caminho | Responsabilidade |
| --- | --- |
| `src/main.tsx` | Inicializa React, tema e roteador. |
| `src/router.tsx` | Declara as URLs da aplicação. |
| `src/pages/` | Compõe as telas de formulário, resultado, histórico e chat. |
| `src/components/features/Simulation/` | Implementa o questionário em etapas e sua barra de progresso. |
| `src/components/features/SimulationResults/` | Exibe os cards de resultado e o insight. |
| `src/components/features/Insight/` | Renderiza diagnóstico, chat, carregamento e erro. |
| `src/components/shared/` | Componentes visuais reutilizáveis. |
| `src/hooks/useSimulationStorage.tsx` | Encapsula leitura, criação, atualização e remoção no `localStorage`. |
| `src/hooks/useInsight.tsx` | Controla a solicitação do insight, seus estados e a persistência. |
| `src/services/aiService.ts` | Faz requisições ao Gemini e trata tentativas temporárias. |
| `src/components/data/aiPrompt.ts` | Define o contrato do JSON esperado da IA e monta o prompt. |
| `src/utils/` | Centraliza conversão de moeda e cálculos financeiros. |
| `src/styles/theme.css` e `src/index.css` | Definem tokens de cor, temas e estilos globais. |

## Rotas

| URL | Tela |
| --- | --- |
| `/` | Nova simulação. |
| `/resultado/:id` | Resultado e insight de uma simulação salva. |
| `/historico` | Lista de simulações, com acesso aos detalhes e exclusão. |
| `/chat/:id` | Página auxiliar para uma simulação; o chat principal está no card de insight do resultado. |

## Execução local

1. Instale o [Node.js](https://nodejs.org/).
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie `.env` na raiz, sem publicar a chave:

   ```env
   VITE_GEMINI_API_KEY=sua_chave_aqui
   VITE_GEMINI_MODEL=gemini-3.6-flash
   ```

4. Inicie o projeto:

   ```bash
   npm run dev
   ```

5. Abra o endereço mostrado no terminal, normalmente `http://localhost:5173`.

## Comandos úteis

```bash
npm install            # instala as dependências
npm run dev            # inicia o projeto em ambiente de desenvolvimento
npm test               # executa os testes automatizados
npm run lint          # verifica estilo e problemas estáticos
npm run build         # valida TypeScript e gera a versão de produção
npm run preview       # serve localmente a versão gerada
npm run format        # formata os arquivos com Prettier
```

## Tecnologias

- React + TypeScript + Vite
- React Router
- Tailwind CSS
- Lucide React
- Google Gemini API
- `localStorage` do navegador

## Persistência e privacidade

Os dados de simulações e conversas são mantidos apenas no `localStorage` do navegador usado. Limpar os dados do site remove o histórico. A chave Gemini é exposta ao bundle do cliente por usar a variável `VITE_`; para produção, o ideal é chamar a IA por um backend que mantenha a chave em segredo.
