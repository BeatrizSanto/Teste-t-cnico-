# MC-70 — Sistema de Consulta ao Manual
### Teste Técnico Full Stack + IA

---

## Como rodar localmente

### Pré-requisitos
- Node.js 18+
- Chave de API da Anthropic (Claude)

### 1. Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` na pasta `backend/`:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxx
PORT=3001
```

Inicie o servidor:

```bash
npm start
# ou para desenvolvimento com hot-reload:
npm run dev
```

O backend ficará disponível em `http://localhost:3001`

### 2. Frontend

Não requer instalação. Abra diretamente no navegador:

```bash
# Opção 1: abrir o arquivo diretamente
open frontend/index.html

# Opção 2: servidor local simples
npx serve frontend
# ou
python3 -m http.server 8080 --directory frontend
```

---

## Fluxo de uso

1. Abra `frontend/index.html` no navegador
2. Cole o texto do manual no **Painel 01**
3. Clique em **"Enviar Texto para a IA"** (chama `POST /upload-text`)
4. No **Painel 02**, digite sua pergunta e clique em **"Perguntar"** (chama `POST /ask`)
5. A resposta aparece abaixo, baseada exclusivamente no texto enviado

---

## Endpoints da API

### `POST /upload-text`
```json
// Request
{ "text": "conteúdo do manual..." }

// Response
{ "message": "Texto armazenado com sucesso.", "length": 3842 }
```

### `POST /ask`
```json
// Request
{ "question": "Qual a capacidade máxima de carga?" }

// Response
{ "answer": "A capacidade máxima absoluta é 180 kg..." }
```

---

## Decisões técnicas

### Backend
- **Node.js + Express**: escolha pragmática para APIs REST simples, zero boilerplate desnecessário, performance adequada.
- **Armazenamento em memória**: conforme o enunciado, o texto é armazenado em variável (`let storedText`). Em produção, seria Redis ou banco de dados.
- **Claude (Anthropic)** como modelo de IA: integração direta via `fetch` para a API `/v1/messages`, sem SDK, mantendo a dependência mínima.
- **System prompt restritivo**: o texto base é injetado no `system prompt`, instruindo o modelo a responder **somente** com base nele. A frase de fallback exata ("Não sei com base nas informações fornecidas.") também é especificada no prompt.

### Frontend
- **HTML/CSS/JS puro**: sem framework, carrega instantaneamente, zero dependências de build.
- **Design industrial/retro 70s**: temático ao equipamento (elevador industrial dos anos 1970). Paleta âmbar/ouro, fontes monoespaçadas e serifadas, grid industrial, ticker de avisos de segurança.
- **UX**: dois painéis lado a lado; feedback visual com loading states, toast notifications e indicador de status.

### Segurança / Boas práticas
- `ANTHROPIC_API_KEY` via variável de ambiente (nunca no código)
- CORS habilitado para desenvolvimento local
- Validação de entrada em ambos os endpoints
- Tratamento de erros com mensagens claras ao frontend

---

