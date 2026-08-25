# 📚 Conhecimento REACT

Um repositório educativo completo sobre **ReactJS**, contendo diversos projetos práticos, conceitos fundamentais e avançados, com exemplos funcionais e bem documentados.

**Descrição:** MiniBlog de diversos assuntos com ReactJS + Firestore

---

## 📋 Tabela de Conteúdos

- [Sobre o Repositório](#-sobre-o-repositório)
- [Projetos Principais](#-projetos-principais)
- [Estrutura e Módulos](#-estrutura-e-módulos)
- [Tecnologias e Ferramentas](#-tecnologias-e-ferramentas)
- [Como Executar](#-como-executar)
- [Temas Abordados](#-temas-abordados)
- [Links Úteis](#-links-úteis)

---

## 🎯 Sobre o Repositório

Este repositório foi criado com o objetivo de documentar e compartilhar conhecimento sobre **ReactJS**, desde conceitos básicos até tópicos avançados. Cada pasta contém projetos práticos que demonstram diferentes funcionalidades e padrões do React moderno.

### 📊 Composição Técnica

- **JavaScript:** 72.2%
- **CSS:** 23.1%
- **HTML:** 4.1%
- **Python:** 0.6%

---

## 🚀 Projetos Principais

### 1. **MiniBlog** 📝
Um blog minimalista desenvolvido com ReactJS e Firestore, permitindo criar, ler e organizar postagens por categorias.

- **Link Deployado:** https://miniblogrjs.vercel.app/
- **Tecnologias:** React 19, Vite, React Router DOM, Firebase (Firestore)
- **Recursos:** 
  - Autenticação com Firebase
  - CRUD de postagens
  - Sistema de tags
  - Integração com Firestore
  - Deploy no Vercel

### 2. **Secret Word** 🎮
Um jogo interativo de adivinhação de palavras, desenvolvido para demonstrar gerenciamento de estado e componentização.

- **Link Deployado:** https://secret-word-iota-lilac.vercel.app/
- **Tecnologias:** React 19, Vite, React DOM
- **Recursos:**
  - Jogo de adivinhar palavras com categorias
  - Sistema de pontuação
  - Gerenciamento de tentativas
  - Interface responsiva

---

## 📁 Estrutura e Módulos

### **1_INTRO** - Introdução ao React
Conceitos básicos do React, componentes simples e primeira aplicação "Hello World"
- Setup inicial com Vite
- Componentização básica
- Props e Estados

### **2_FORM** - Formulários
Manipulação de formulários e inputs em React
- Controlled components
- Validação de dados
- Tratamento de eventos

### **3_AVANCANDO** - Conceitos Avançados
Tópicos intermediários do React
- React Router (navegação)
- Hooks customizados
- Padrões de componentes

### **4_COMPONENTS** - Componentes e Componentização
Aprofundamento em arquitetura de componentes
- Componentes funcionais
- Reutilização de código
- Padrões de design

### **5_FORMULARIOS** - Formulários Avançados
Validação e gerenciamento de formulários complexos
- Controle de estado
- Validação em tempo real
- Integração com APIs

### **6_REACT_HOOKS** - React Hooks
Explorando todos os hooks do React
- `useState`
- `useEffect`
- `useContext`
- `useRef`
- `useCallback`
- `useMemo`
- Custom Hooks

### **7_CONSUMINDO_API** - Consumindo APIs
Integração com APIs externas
- Fetch API
- Tratamento de requisições
- Tratamento de erros
- Loading states

### **8_REACT_ROUTER** - React Router
Roteamento e navegação em SPAs
- Route configuration
- Dynamic routing
- Params e query strings
- Nested routes

### **9_CONTEXT** - Context API
Gerenciamento de estado global
- Context Provider
- useContext hook
- Alternativa ao Redux
- State management patterns

### **CALCULADORA** - Aplicação Calculadora
Uma calculadora interativa construída com React
- Operações matemáticas
- Interface intuitiva
- Estado e eventos

### **ToDo** - Aplicação To-Do
Sistema de tarefas com funcionalidades de CRUD
- Adicionar tarefas
- Marcar como concluída
- Remover tarefas

### **MiniBlog** - Blog Completo
Projeto full-stack com React e Firebase
- Postagens dinâmicas
- Sistema de autenticação
- Banco de dados Firestore
- Deploy em produção

### **SECRET_WORD** - Jogo de Palavras
Jogo educativo de adivinhar palavras
- Lógica de jogo
- Gerenciamento de pontuação
- Interface gamificada

---

## 🛠️ Tecnologias e Ferramentas

### **Frameworks & Bibliotecas**

| Tecnologia | Versão | Uso |
|-----------|--------|-----|
| **React** | 19.x | Biblioteca principal para UI |
| **React DOM** | 19.x | Renderização no DOM |
| **React Router** | 7.x | Roteamento e navegação |
| **Firebase** | 12.x | Backend e Firestore (MiniBlog) |

### **Ferramentas de Build & Dev**

| Ferramenta | Versão | Uso |
|-----------|--------|-----|
| **Vite** | 8.x | Build tool e dev server |
| **ESLint** | 10.x | Linting de código |
| **Oxlint** | 1.x | Linting otimizado (MiniBlog) |
| **Oxc** | Latest | Parser JavaScript/TypeScript |

### **Dependências de Desenvolvimento**

- `@types/react` - Type definitions para React
- `@types/react-dom` - Type definitions para React DOM
- `@vitejs/plugin-react` - Integração React com Vite
- `eslint-plugin-react-hooks` - Rules para React Hooks
- `eslint-plugin-react-refresh` - HMR refresh rules
- `globals` - Definições globais para ESLint

### **Plataformas de Deploy**

- **Vercel** - Hospedagem de aplicações React
  - MiniBlog: https://miniblogrjs.vercel.app/
  - Secret Word: https://secret-word-iota-lilac.vercel.app/

---

## 💻 Como Executar

### Pré-requisitos
- Node.js (versão 18+)
- npm ou yarn instalados

### Passos Básicos

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/arthurresendes/Conhecimento-REACT.git
   cd Conhecimento-REACT
