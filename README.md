
# Conhecimento-REACT

Repositório educacional composto por aplicações práticas desenvolvidas com React e outras tecnologias associadas ao ecossistema JavaScript. O projeto reúne experimentos progressivos sobre componentes, estado, formulários, estilos, requisições HTTP, navegação, Context API, Hooks e integrações com Firebase e FastAPI.

Além dos módulos didáticos, o repositório contém projetos completos, como o **MiniBlog**, um **jogo de adivinhação de palavras**, uma **calculadora**, uma **lista de tarefas** e um exemplo de integração entre React e Python.

> **Demonstração do MiniBlog:** https://miniblogrjs.vercel.app/
> **Demonstração do Secret Word:** https://secret-word-iota-lilac.vercel.app/

## Índice

- [Objetivo do Projeto](#objetivo-do-projeto)
- [Stack Tecnológica](#stack-tecnológica)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Principais Implementações](#principais-implementações)
- [Conhecimentos Técnicos Aplicados](#conhecimentos-técnicos-aplicados)
- [Arquitetura e Funcionamento](#arquitetura-e-funcionamento)
- [Como Executar o Projeto](#como-executar-o-projeto)
- [Testes e Validações](#testes-e-validações)
- [Considerações Finais](#considerações-finais)

## Objetivo do Projeto

O objetivo principal é documentar, na prática, a evolução do aprendizado em React. Os diretórios foram organizados como módulos independentes, permitindo que cada conceito seja estudado em um projeto pequeno e isolado.

O repositório demonstra conhecimentos relacionados a:

- Componentização de interfaces;
- Gerenciamento de estado;
- Hooks nativos e personalizados;
- Comunicação com APIs;
- Persistência com Firebase;
- Autenticação de usuários;
- Navegação em aplicações SPA;
- Compartilhamento de estado global;
- Manipulação de formulários;
- Organização de arquivos em aplicações React;
- Integração entre front-end React e API FastAPI;
- Construção e execução de projetos com Vite.

## Stack Tecnológica

### Linguagens

| Tecnologia | Utilização |
|---|---|
| JavaScript | Implementação dos componentes, Hooks, navegação, estado e integrações |
| JSX | Construção declarativa da interface React |
| CSS | Estilos globais, arquivos específicos e CSS Modules |
| HTML | Documento principal das aplicações Vite |
| Python | API HTTP construída com FastAPI no desafio de integração |

### Frameworks e bibliotecas principais

| Tecnologia | Utilização no projeto |
|---|---|
| React | Biblioteca utilizada nas interfaces principais |
| React DOM | Inicialização da árvore de componentes no navegador |
| React Router DOM | Rotas, parâmetros, navegação, redirecionamentos e página não encontrada |
| Firebase Authentication | Cadastro, login, logout e observação do estado de autenticação |
| Firebase Firestore | Persistência das postagens e consultas em tempo real |
| Vite | Ambiente de desenvolvimento e empacotamento das aplicações |
| FastAPI | Implementação da API Python |
| Pydantic | Validação dos dados recebidos pela API |
| Uvicorn | Servidor ASGI utilizado para executar a aplicação FastAPI |
| CORS Middleware | Comunicação entre o front-end local e a API Python |
| Oxlint | Verificação estática em algumas aplicações |
| ESLint | Regras de qualidade presentes em diversos projetos |

### Outras ferramentas

- npm para gerenciamento de dependências;
- package-lock.json para definição reproduzível das dependências;
- Vercel como plataforma de deploy das aplicações publicadas;
- JSON como formato utilizado pelo servidor de dados no exemplo HTTP;
- GitHub para versionamento e hospedagem;
- `.gitignore` para organização de arquivos locais e dependências;
- `.gitattributes` para normalização de atributos Git.

## Estrutura do Projeto

~~~text
Conhecimento-REACT/
├── 1_INTRO/
│   ├── conhecimento.txt
│   └── hello-world2/
├── 2_COMPONENTS/
│   ├── challenge/
│   └── fundamentos/
├── 3_AVANCANDO/
│   ├── src/
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── eslint.config.js
├── 4_CSS_REACT/
│   ├── css/
│   └── challengecss/
├── 5_FORMULARIOS/
│   └── form/
├── 7_REQUISICOES/
│   └── httpreact/
│       ├── data/
│       │   └── db.json
│       └── src/
├── 8_REACT_ROUTER/
│   └── routers/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       └── src/
├── 9_CONTEXT/
│   └── context-api/
│       ├── src/components/
│       ├── src/context/
│       ├── src/hooks/
│       └── src/pages/
├── 10_Hooks/
│   └── hooks/
│       └── src/pages/
├── CALCULADORA/
│   ├── components/
│   └── src/
├── Desafio/
│   ├── Back-end/
│   │   └── main.py
│   └── Front-end/
│       └── Desafio_api/
├── Desafio_contador/
│   └── contador/
├── MiniBlog/
│   └── miniblog/
│       └── src/
│           ├── components/
│           ├── context/
│           ├── firebase/
│           ├── hooks/
│           └── pages/
├── SECRET_WORD/
│   └── secret-word/
│       └── src/
│           ├── components/
│           └── data/
├── ToDo/
│   └── todo/
├── .gitattributes
└── README.md
~~~

### 1_INTRO

Contém o primeiro contato com React. O diretório inclui uma aplicação `hello-world2` criada com Vite e um arquivo `conhecimento.txt` utilizado como anotação sobre conceitos iniciais.

Os conhecimentos demonstrados são:

- Inicialização de uma aplicação React;
- Estrutura mínima gerada pelo Vite;
- Importação e renderização de componentes;
- Inserção da aplicação em um elemento do HTML;
- Separação entre ponto de entrada e componente principal.

### 2_COMPONENTS

Agrupa estudos sobre componentes funcionais e componentização.

O subdiretório `fundamentos` apresenta a construção da interface a partir de componentes independentes, enquanto `challenge` representa um exercício prático de aplicação desses conceitos.

Essa área demonstra:

- Criação de componentes;
- Reutilização de código;
- Organização visual em unidades menores;
- Composição entre componentes;
- Tratamento de propriedades;
- Estilos associados a componentes.

### 3_AVANCANDO

Projeto Vite criado para experimentos sobre conceitos intermediários do React. Contém `src`, `public`, configuração do ESLint e configuração do Vite.

Nessa camada são aplicadas técnicas mais avançadas em relação aos componentes iniciais, como organização do código-fonte e uso de recursos modernos disponíveis no ecossistema React.

### 4_CSS_REACT

Possui dois exemplos: `css`, voltado ao uso de CSS em aplicações React, e `challengecss`, que aplica esses conceitos em um exercício visual.

Os estilos podem ser associados diretamente ao componente ou estruturados em arquivos separados. O módulo demonstra que a aplicação React pode combinar lógica JavaScript e folhas de estilo sem acoplamento em um único template.

### 5_FORMULARIOS

Contém o projeto `form`, voltado ao controle de formulários.

A implementação usa componentes controlados, armazenando o valor dos inputs no estado React e atualizando esse valor por meio dos eventos de alteração. Esse padrão permite:

- Captura dos dados digitados pelo usuário;
- Atualização imediata da interface;
- Validação antes do envio;
- Inicialização e limpeza de campos;
- Centralização dos valores do formulário.

### 7_REQUISICOES

O projeto `httpreact` demonstra operações CRUD por meio da Fetch API.

O diretório `data/db.json` funciona como base de dados para um servidor JSON executado separadamente. A aplicação possui estados para nome, preço, atualização e busca por ID.

O fluxo implementado inclui:

1. Listagem inicial dos produtos;
2. Envio de uma requisição `POST` para cadastrar;
3. Envio de uma requisição `PATCH` para atualizar;
4. Envio de uma requisição `DELETE` para remover;
5. Busca de um produto específico por ID;
6. Atualização dos estados controlados do formulário;
7. Renderização dos resultados recebidos pela API.

A URL utilizada é `http://localhost:3000/products/`.

### 8_REACT_ROUTER

Contém uma aplicação criada para praticar React Router.

A estrutura separa componentes reutilizáveis, páginas e outras implementações. Em `src/App.jsx`, o projeto utiliza:

- `BrowserRouter`;
- `Routes`;
- `Route`;
- Parâmetros de rota;
- `Navigate`;
- Redirecionamento;
- Rota curinga para conteúdo não encontrado;
- Componente de busca;
- Links de navegação.

As rotas demonstradas incluem páginas principais, detalhes de produtos, páginas informativas, busca e uma página de erro para caminhos inexistentes.

### 9_CONTEXT

O projeto `context-api` utiliza a Context API do React para compartilhar informações entre diferentes partes da interface.

A organização contém:

- `context`, responsável pela implementação do contexto;
- `hooks`, responsável pelo acesso ao contexto;
- `components`, com elementos que consomem o estado compartilhado;
- `pages`, representando as telas da aplicação.

Isso evita o repasse manual das mesmas propriedades por vários níveis de componentes e demonstra uma alternativa simples ao gerenciamento externo de estado.

### 10_Hooks

A aplicação `hooks` demonstra navegação entre páginas e comportamentos associados a componentes funcionais.

Os diretórios `pages` concentram telas independentes, enquanto `App.jsx` configura as rotas principais.

Hooks nativos utilizados em implementações presentes no repositório incluem:

- `useState`;
- `useEffect`;
- `useCallback`;
- `useReducer`;
- `useContext`;
- `useRef`;
- `useMemo`;
- `useParams`;
- `useSearchParams`.

Além deles, o repositório contém vários Hooks personalizados no MiniBlog.

### CALCULADORA

A aplicação separa componentes em uma pasta própria e concentra a interface em `src`.

Esse projeto demonstra:

- Organização baseada em componentes;
- Estilos dedicados ao cálculo visual;
- Atualização de estado de acordo com as ações do usuário;
- Separação do ponto de entrada de aplicação;
- Configuração com Vite e ESLint.

### Desafio

Esse diretório demonstra uma integração entre um front-end React e uma API Python.

#### Back-end

`Desafio/Back-end/main.py` implementa uma API com FastAPI.

A aplicação:

- Inicializa uma instância de `FastAPI`;
- Mantém uma lista em memória com alunos;
- Expõe uma rota `GET /ver_alunos`;
- Expõe uma rota `POST /adicionar_aluno`;
- Valida os dados recebidos com uma classe Pydantic;
- Permite requisições de `http://localhost:5173` por meio do CORS;
- Executa Uvicorn na porta `8000` quando iniciada diretamente.

O modelo `Aluno` declara `id` e `name`, garantindo que os dados recebidos pela API possuam os tipos esperados.

#### Front-end

`Desafio/Front-end/Desafio_api` contém uma interface Vite que realiza o consumo da API por meio da pasta `src/api` e componentes separados.

Esse módulo evidencia comunicação HTTP entre duas tecnologias diferentes:

~~~text
React
  ↓
Requisição HTTP
  ↓
FastAPI
  ↓
Validação Pydantic
  ↓
Resposta JSON
  ↓
React atualiza a interface
~~~

### Desafio_contador

Projeto criado como exercício de componente, estado e interação.

O componente principal em `src/App.jsx` utiliza lógica React para manter o valor exibido e atualizá-lo a partir de eventos. A pasta `components` permite que partes da interface sejam isoladas em componentes menores.

### MiniBlog

O MiniBlog é a aplicação mais completa do repositório.

#### Tecnologias utilizadas

- React;
- React DOM;
- React Router DOM;
- Firebase Authentication;
- Firebase Firestore;
- Vite;
- Oxlint;
- CSS Modules;
- CSS global.

#### Dependências declaradas

~~~json
{
  "firebase": "^12.16.0",
  "react": "^19.2.7",
  "react-dom": "^19.2.7",
  "react-router": "^8.3.0",
  "react-router-dom": "^7.18.2",
  "vite": "^8.1.1",
  "oxlint": "^1.71.0"
}
~~~

#### Arquitetura do MiniBlog

~~~text
App
├── AuthProvider
├── BrowserRouter
│   ├── NavBar
│   ├── Routes
│   │   ├── /                  -> Home
│   │   ├── /about             -> About
│   │   ├── /search            -> Search
│   │   ├── /post/:id          -> Post
│   │   ├── /login             -> Login
│   │   ├── /register          -> Register
│   │   ├── /post/create       -> CreatePost
│   │   ├── /posts/edit/:id    -> EditPost
│   │   └── /dashboard         -> Dashboard
│   └── Footer
└── Firebase / Firestore / Authentication
~~~

A inicialização começa em `src/main.jsx`. O componente `App.jsx` monitora o usuário autenticado por meio de `onAuthStateChanged`, enquanto `AuthProvider` disponibiliza o usuário atual para os componentes da aplicação.

Durante o carregamento inicial da sessão, a interface exibe a mensagem `Carregando...`. Depois, as rotas públicas e privadas são resolvidas:

- Usuários não autenticados são redirecionados ao login ao acessar áreas privadas;
- Usuários autenticados não conseguem permanecer nas páginas de login ou cadastro;
- Os dados das postagens são consultados no Firestore;
- Apenas o estado de autenticação do usuário é armazenado no Context.

#### Configuração do Firebase

A aplicação utiliza variáveis do Vite:

~~~env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
~~~

Elas são interpretadas por `src/firebase/config.jsx`, que inicializa o Firebase e cria a conexão com o Firestore.

#### Páginas

- `Home`: lista as postagens disponíveis e permite pesquisar;
- `About`: apresenta informações sobre o projeto;
- `Search`: processa termos de busca e exibe resultados;
- `Post`: mostra uma postagem individual;
- `Login`: autentica o usuário;
- `Register`: cria uma conta e define o nome de exibição;
- `CreatePost`: cria uma nova postagem;
- `EditPost`: altera uma postagem existente;
- `Dashboard`: lista as postagens pertencentes ao usuário autenticado.

#### Componentes

- `NavBar`: apresenta a navegação e muda os links conforme o estado da autenticação;
- `Footer`: exibe o rodapé da aplicação;
- `PostDetail`: representa a prévia de uma postagem nas listagens.

Os componentes possuem CSS Modules próprios, como `NavBar.module.css`, `Footer.module.css` e `PostDetail.module.css`.

#### Hooks personalizados

| Hook | Responsabilidade |
|---|---|
| `useAuthentication` | Cadastro, login, logout e observação da autenticação |
| `useInsertDocument` | Inserção de documentos no Firestore |
| `useFetchDocument` | Consulta de coleções com filtros, ordenação e atualização em tempo real |
| `useFetchDoc` | Busca de um documento específico |
| `useUpdateDocument` | Atualização de documentos |
| `useDeleteDocument` | Exclusão de documentos |
| `useQuery` | Construção ou processamento de consultas |

Os Hooks encapsulam lógica repetitiva e centralizam o estado de carregamento e erro.

#### Fluxo de autenticação

1. `useAuthentication` cria o objeto de autenticação do Firebase;
2. O formulário chama `createUser` ou `login`;
3. A operação é enviada ao Firebase Authentication;
4. O método `onAuthStateChanged` atualiza o usuário em `App`;
5. `AuthContext` disponibiliza o usuário para os componentes;
6. Rotas privadas são liberadas ou bloqueadas conforme o estado da sessão.

Erros da autenticação são transformados em mensagens compreensíveis para a interface.

#### Fluxo de persistência

1. Uma página chama um Hook personalizado;
2. O Hook recebe o nome da coleção;
3. O Firestore é acessado por meio de `src/firebase/config.jsx`;
4. Consultas usam `collection`, `query`, `where`, `orderBy` e `onSnapshot`;
5. Os documentos são convertidos em objetos JavaScript;
6. Estados de `loading`, `documents` e `error` são atualizados;
7. Os componentes renderizam os dados.

A inserção adiciona `Timestamp.now()` ao documento, permitindo ordenação cronológica das postagens.

### SECRET_WORD

O Secret Word é um jogo completo de adivinhação de palavras.

#### Componentes

- `StartScreen`: tela inicial e botão para começar;
- `Game`: entrada da letra, palavra parcial e letras incorretas;
- `GameOver`: resultado final e opção de reiniciar;
- Arquivos CSS associados às três etapas.

#### Funcionamento

1. `App.jsx` mantém o estágio atual, pontuação, tentativas e letras;
2. `pickWordAndCategory` escolhe aleatoriamente uma categoria e uma palavra;
3. A palavra é convertida em letras minúsculas;
4. O componente `Game` recebe o estado atual;
5. `verifyLetter` compara a letra informada com a palavra;
6. Acertos são adicionados ao estado de letras corretas;
7. Erros são adicionados ao estado de letras incorretas e reduzem tentativas;
8. O jogo termina quando não restam tentativas;
9. Quando todas as letras únicas são acertadas, são somados 100 pontos e uma nova palavra é sorteada;
10. A tela de fim permite reiniciar pontuação e tentativas.

Os estados são isolados por responsabilidades:

- `gameStage` controla a tela atual;
- `guesses` controla as tentativas restantes;
- `score` acumula a pontuação;
- `guessedLetters` armazena acertos;
- `wrongLetters` armazena erros;
- `letters` representa a palavra atual;
- `pickedCategory` identifica a categoria sorteada.

O projeto usa `useState`, `useEffect` e `useCallback` para coordenar o ciclo de jogo.

## Principais Implementações

### 1. Sistema de autenticação do MiniBlog

O cadastro utiliza `createUserWithEmailAndPassword` e `updateProfile`. O login utiliza `signInWithEmailAndPassword`. O logout utiliza `signOut`.

O estado da sessão é monitorado em `App.jsx` por `onAuthStateChanged`. Essa abordagem permite reconhecer mudanças externas no usuário e atualizar a interface sem recarregar a aplicação.

### 2. CRUD de postagens no MiniBlog

Os documentos são armazenados na coleção definida pela página ou pelo componente que chama o Hook.

- Inserção: `addDoc`;
- Consulta: `collection`, `query`, `orderBy`, `where`;
- Atualização: operação encapsulada em `useUpdateDocument`;
- Exclusão: operação encapsulada em `useDeleteDocument`;
- Atualização em tempo real: `onSnapshot`.

### 3. Controle de acesso por rota

React Router determina quais telas podem ser acessadas.

As rotas privadas são envolvidas por verificações como:

~~~jsx
user ? <CreatePost /> : <Navigate to="/login" />
~~~

Dessa forma, o redirecionamento ocorre no próprio navegador sem uma requisição adicional ao servidor.

### 4. Requisições CRUD no projeto HTTP

A aplicação `httpreact` utiliza o Hook `useFetch` para centralizar o acesso à API.

O componente:

- Recupera dados com `GET`;
- Envia novos registros com `POST`;
- Atualiza registros com `PATCH`;
- Remove registros com `DELETE`;
- Busca registros por ID;
- Atualiza os formulários por meio de estados controlados.

### 5. Integração React e FastAPI

O desafio implementa uma comunicação entre front-end e back-end:

- O React inicia a requisição;
- O navegador envia dados HTTP;
- A API recebe a requisição;
- Pydantic valida o modelo `Aluno`;
- FastAPI envia o JSON de resposta;
- React atualiza a interface.

O CORS está restrito ao endereço `http://localhost:5173`, enquanto o servidor Python espera conexões na porta `8000`.

### 6. Jogo de palavras

A lógica principal permanece em `App.jsx`, enquanto a interface é distribuída em componentes.

O projeto demonstra estados dependentes, efeitos condicionais, normalização de dados, geração aleatória e controle de uma máquina de estados simples baseada em três etapas: início, jogo e fim.

## Conhecimentos Técnicos Aplicados

### JavaScript e JSX

O projeto usa arrays, objetos, funções, arrow functions, desestruturação, métodos de coleção como `map`, `filter` e `includes`, promessas assíncronas e classes Pydantic no back-end Python.

JSX permite declarar componentes que combinam marcação HTML e expressões JavaScript.

### Componentização

Os projetos são divididos em componentes como telas, formulários, barras de navegação, rodapés e elementos de jogo.

O benefício é separar responsabilidades e reutilizar partes da interface em diferentes contextos.

### Estado e reatividade

`useState` controla valores que afetam o resultado da interface.

No Secret Word, por exemplo, alterações nas tentativas, letras acertadas ou letras erradas desencadeiam a atualização da aplicação. No MiniBlog, estados representam usuário, carregamento, documentos e erros.

### Hooks

`useEffect` é usado para observar alterações e executar operações após a renderização.

`useCallback` evita recriar determinadas funções em efeitos dependentes. `useReducer` organiza ações de carregamento e inserção no Hook `useInsertDocument`.

Hooks personalizados promovem reutilização de lógica relacionada a banco de dados e autenticação.

### Context API

O MiniBlog usa um contexto para disponibilizar o usuário autenticado à navegação e às páginas.

O problema resolvido é evitar que o estado do usuário precise ser repassado manualmente por todos os níveis da interface.

### React Router

React Router permite criar múltiplas páginas em uma única aplicação.

O projeto demonstra rotas públicas, privadas, parâmetros dinâmicos, redirecionamentos e páginas inexistentes.

### Formulários controlados

Os formulários armazenam o valor dos inputs no estado React.

Isso permite controlar o conteúdo exibido, resetar campos após o envio e preparar os dados antes de enviá-los ao Firebase, ao servidor JSON ou ao FastAPI.

### CSS

O projeto usa CSS global e CSS Modules.

CSS Modules permitem associar estilos a componentes específicos, reduzindo conflitos de nomes e facilitando a manutenção.

### Autenticação

A autenticação é fornecida pelo Firebase Authentication.

O projeto demonstra cadastro por e-mail e senha, atualização do nome de perfil, login, logout e identificação da sessão ativa.

### Persistência de dados

O Firestore é utilizado como banco NoSQL.

Documentos são armazenados em coleções e podem conter arrays, datas, identificadores, textos e referências ao usuário.

`Timestamp.now()` cria uma marcação temporal usada na ordenação das postagens.

### Comunicação HTTP

A aplicação usa Fetch API para comunicação com um servidor JSON local.

A integração com FastAPI demonstra uma comunicação entre React e Python baseada em endpoints HTTP e JSON.

### Validação de dados

Pydantic valida o corpo das requisições enviadas ao FastAPI.

No front-end, o estado controla os campos antes do envio e prepara os dados para processamento.

### Tratamento de erros

Os Hooks do Firebase capturam exceções e transformam mensagens técnicas em textos apresentados ao usuário.

O projeto usa estados separados de `error` e `loading`, permitindo representar falha e progresso sem alterar o fluxo principal da interface.

### Organização de projetos Vite

Cada aplicação possui:

- Arquivo HTML;
- Código-fonte em `src`;
- Dependências declaradas em `package.json`;
- Lockfile;
- Configuração de ESLint;
- Configuração do Vite;
- `.gitignore`.

### Programação orientada a componentes

Os componentes funcionais recebem propriedades e retornam elementos React.

No MiniBlog e no Secret Word, a interface é construída por composição: um componente pai mantém o estado e componentes menores recebem dados e funções para representar ou alterar esse estado.

## Arquitetura e Funcionamento

O repositório é uma coleção de projetos independentes que compartilham o padrão de organização iniciado com Vite.

A arquitetura geral pode ser entendida em três níveis:

~~~text
Aplicações didáticas
├── Componentes isolados
├── Experimentos de estado
└── Exemplos de tecnologias específicas

Aplicações completas
├── MiniBlog
├── Secret Word
├── Calculadora
└── To-Do

Integrações
├── React + Firebase
├── React + JSON Server
└── React + FastAPI
~~~

Cada projeto possui seu próprio fluxo de execução. Os comandos de desenvolvimento devem ser executados dentro da pasta da aplicação desejada.

## Como Executar o Projeto

### Pré-requisitos gerais

Para os projetos React:

- Node.js;
- npm;
- Navegador moderno.

Para o back-end Python:

- Python instalado;
- FastAPI;
- Uvicorn;
- Pydantic.

### Clonar o repositório

~~~bash
git clone https://github.com/arthurresendes/Conhecimento-REACT.git
cd Conhecimento-REACT
~~~

### Executar o MiniBlog

~~~bash
cd MiniBlog/miniblog
npm install
npm run dev
~~~

O endereço local será informado pelo terminal do Vite.

Antes de iniciar, configure as variáveis Firebase:

~~~env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
~~~

Crie um projeto no Firebase e habilite:

- Authentication com login por e-mail e senha;
- Cloud Firestore;
- Domínios utilizados pela aplicação nas configurações autorizadas.

Para gerar o build:

~~~bash
npm run build
~~~

Para executar a prévia do build:

~~~bash
npm run preview
~~~

Para executar o lint:

~~~bash
npm run lint
~~~

### Executar o Secret Word

~~~bash
cd SECRET_WORD/secret-word
npm install
npm run dev
~~~

Build:

~~~bash
npm run build
npm run preview
~~~

### Executar a calculadora

~~~bash
cd CALCULADORA
npm install
npm run dev
~~~

### Executar o To-Do

~~~bash
cd ToDo/todo
npm install
npm run dev
~~~

### Executar os exemplos de Hooks, Context, formulários e requisições

Entre na pasta desejada e execute:

~~~bash
npm install
npm run dev
~~~

Exemplos:

**Hooks:**

~~~bash
cd 10_Hooks/hooks
npm install
npm run dev
~~~

**Context API:**

~~~bash
cd 9_CONTEXT/context-api
npm install
npm run dev
~~~

**React Router:**

~~~bash
cd 8_REACT_ROUTER/routers
npm install
npm run dev
~~~

**Requisições HTTP:**

~~~bash
cd 7_REQUISICOES/httpreact
npm install
npm run dev
~~~

### Executar o desafio com FastAPI

Instale as dependências:

~~~bash
pip install fastapi uvicorn pydantic
~~~

Inicie o servidor Python:

~~~bash
cd Desafio/Back-end
python main.py
~~~

Ou:

~~~bash
uvicorn main:app --reload
~~~

A API ficará disponível em:

~~~text
http://127.0.0.1:8000
~~~

Endpoints disponíveis:

- `GET /ver_alunos`
- `POST /adicionar_aluno`

Exemplo de cadastro:

~~~bash
curl -X POST http://127.0.0.1:8000/adicionar_aluno \
  -H "Content-Type: application/json" \
  -d "{\"id\":4,\"name\":\"Ana\"}"
~~~

Em outro terminal, execute o front-end:

~~~bash
cd Desafio/Front-end/Desafio_api
npm install
npm run dev
~~~

O CORS configurado permite o endereço `http://localhost:5173`. Caso a porta do Vite seja diferente, esse domínio precisa ser incluído no `allow_origins` da API.

### Executar o exemplo HTTP

A aplicação `httpreact` espera uma API disponível em:

~~~text
http://localhost:3000/products/
~~~

A pasta contém `data/db.json`, utilizada como base de dados para o servidor JSON.

Uma configuração possível é:

~~~bash
npx json-server --watch data/db.json --port 3000
~~~

Depois execute o front-end em outro terminal:

~~~bash
cd 7_REQUISICOES/httpreact
npm install
npm run dev
~~~

## Testes e Validações

A validação dos projetos é realizada por meio de:

- Build com Vite;
- ESLint;
- Oxlint;
- Execução manual das aplicações;
- Verificação visual das interfaces;
- Requisições locais aos servidores HTTP;
- Conferência dos resultados das operações CRUD;
- Verificação dos fluxos de autenticação;
- Validação dos dados enviados à API FastAPI.

Os arquivos `eslint.config.js` e `.oxlintrc.json` fazem parte da padronização e análise estática do código.

## Considerações Finais

Este repositório apresenta uma trajetória prática de aprendizado em desenvolvimento front-end. Os primeiros módulos trabalham fundamentos isolados, enquanto os projetos posteriores demonstram integração entre componentes, estado, rotas, APIs, autenticação e banco de dados.

O MiniBlog concentra a maior parte dos conceitos de aplicação real:

- Arquitetura por páginas e componentes;
- Context API;
- Hooks personalizados;
- Firebase Authentication;
- Firestore;
- CSS Modules;
- React Router;
- Tratamento de estados e erros.

O Secret Word demonstra um ciclo completo de aplicação com máquina de estados simples. O módulo FastAPI amplia a abrangência do repositório ao mostrar uma integração entre JavaScript no navegador e Python no servidor.

Em conjunto, o conteúdo evidencia progressão técnica desde componentes básicos até aplicações com persistência, autenticação e comunicação entre sistemas.
