# QualifiQI

Plataforma para divulgar cursos gratuitos de qualificação profissional, presenciais e on-line. Usuários se cadastram, publicam cursos que encontraram, buscam oportunidades e salvam os cursos que querem fazer depois.

> "A aplicação visa trazer educação de qualidade e gratuita, tanto presencialmente quanto on-line, democratizando o acesso a sabedoria para que cada vez mais as pessoas consigam se qualificar, melhorando suas carreiras e até mesmo dando início nelas."

Projeto final do **Programa Transforma Futuros (RECODE)** — **ODS 4: Educação de Qualidade**.

## O que dá pra fazer

- Criar conta e entrar (login)
- Publicar um curso gratuito que achou (presencial ou on-line)
- Buscar cursos e ver os detalhes de cada um
- Salvar cursos pra ver depois (página de salvos)
- Editar e excluir os cursos que você publicou
- Editar o perfil e excluir a conta

## Tecnologias

| Tecnologia | Versão | Para que serve |
|---|---|---|
| React | 19 | Construção das telas (componentes) |
| React Router (`react-router-dom`) | 7 | Navegação entre páginas |
| Vite | 8 | Servidor de desenvolvimento, build e proxy da API |
| @vitejs/plugin-react | 6 | Suporte a JSX no Vite |
| Axios | 1 | Chamadas HTTP para a API |
| JavaScript (JSX) | — | Linguagem dos componentes |
| CSS | — | Estilos por página e componente |
| oxlint | 1 | Verificação de código (lint) |
| npm | — | Gerenciador de pacotes |

## Estrutura do projeto

```
qualifiqi/
├── src/
│   ├── components/  # Navbar, Footer, CourseCard
│   ├── context/     # AuthContext (login e sessão)
│   ├── pages/       # Home, Login, CadastrarUsuario, CadastrarCurso,
│   │                # CursoDetalhe, Salvos
│   ├── config.js    # endereço da API (/api)
│   └── main.jsx
├── vite.config.js   # proxy /api -> Java e allowedHosts do ngrok
└── package.json
```

## Como rodar

### Pré-requisitos

- Node.js 18+ e npm
- A API rodando — sem ela, a lista de cursos fica vazia. A API está em [qualifiqi_api](https://github.com/ChristianDRyan/qualifiqi_api) (Java 21 + Spring Boot + MySQL).

### Passos

```bash
npm install     # apenas na primeira vez
npm run dev
```

Acesse `http://localhost:5173`.

### Como o front fala com a API

`src/config.js` define `API = '/api'`, e o `vite.config.js` repassa tudo que começa com `/api` para `http://localhost:8080` (o Java). Assim o navegador conversa só com a porta 5173, sem problema de CORS.

## Acesso externo via ngrok

Pra abrir o site em outro dispositivo (celular, por exemplo), expõe **somente o front** (porta 5173). O front chama `/api` e o Vite repassa para o Java no seu computador — não precisa de um segundo túnel.

1. Deixe rodando: API Java (porta 8080) e `npm run dev` (porta 5173).
2. Em um terminal novo, abra o túnel do front:

```bash
ngrok http 5173
```

O ngrok mostra uma linha `Forwarding`, por exemplo:

```
https://<seu-dominio>.ngrok-free.app -> http://localhost:5173
```

3. Libere o domínio no `vite.config.js`, em `allowedHosts`, **sem** `https://`:

```js
server: {
  host: true,
  allowedHosts: ['<seu-dominio>.ngrok-free.app'],
  proxy: {
    '/api': { target: 'http://localhost:8080', changeOrigin: true },
  },
},
```

Depois, **reinicie o `npm run dev`**.

4. Abra o link do ngrok no navegador (PC ou celular). Na primeira vez, clique em **Visit Site** e recarregue com Ctrl+F5.

**Quando o link mudar** (no plano gratuito, a cada reinício do ngrok):

- Atualize `allowedHosts` no `vite.config.js`.
- Reinicie o `npm run dev`.
- Abra o novo link e clique em **Visit Site**.

**Limitação:** o acesso externo só funciona enquanto o seu computador estiver ligado com Java, MySQL e front rodando.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento (porta 5173) |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Roda o oxlint no código |

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| Lista de cursos vazia | API Java ou MySQL parados | Suba a API e teste `curl http://localhost:8080/api/courses` |
| `Blocked request. This host is not allowed` | Domínio do ngrok fora do `allowedHosts` | Adicione o domínio em `vite.config.js` e reinicie o `npm run dev` |
| Erro de CORS no console | Front chamando a API em outro endereço | Confirme que `src/config.js` tem `export const API = '/api';` |
| "Não consegui falar com o servidor" no login | O ngrok devolveu a página de aviso | Abra o link, clique em **Visit Site** e tente de novo |

## Autor

Christian Souza — [ChristianDRyan](https://github.com/ChristianDRyan)
