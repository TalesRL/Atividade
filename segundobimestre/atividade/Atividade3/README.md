# Cadastro de produtos — React + Express

Projeto único com duas pastas: `backend/` (API Express) e `frontend/` (React + Vite).

## Requisitos

Node.js 20.19+ ou 22.12+ (para a versão do Vite usada) e npm.

## Rodar durante o desenvolvimento

Abra o terminal na **pasta principal**, onde está o `package.json` da raiz:

```bash
npm install
npm run dev
```

Acesse **http://localhost:5173**. O React usa `/api/produtos` e o Vite encaminha essa rota ao Express em `http://localhost:3000`. Um único comando inicia os dois processos.

## Rodar tudo na mesma porta (após gerar o frontend)

```bash
npm run build
npm start
```

Abra **http://localhost:3000**. O Express serve a interface React e os endpoints da API na mesma porta.

## Rotas

- `GET /api/produtos` — listar (200)
- `GET /api/produtos/:id` — consultar (200 ou 404)
- `POST /api/produtos` — cadastrar (`{ "nome": "Cadeira", "preco": 150 }`, 201)
- `PUT /api/produtos/:id` — atualizar nome e preço (200, 400 ou 404)
- `DELETE /api/produtos/:id` — excluir (200 ou 404)

O frontend permite listar, cadastrar e excluir e mostra mensagens de erro e sucesso. IDs são atribuídos automaticamente no backend. Os produtos são mantidos **somente em memória**; reiniciar o backend restaura os três produtos iniciais.

## GitHub

O `.gitignore` da raiz contém `node_modules/` e `dist/`. Envie a pasta principal inteira ao repositório, incluindo os três `package.json` e o arquivo `package-lock.json` criado pelo `npm install`.
