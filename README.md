# TADS Store

Loja virtual desenvolvida em React como Projeto Integrador das Semanas 12 a 15 da disciplina de Desenvolvimento Front-End II.

## Como rodar o projeto

1. Certifique-se de ter o Node.js instalado na sua máquina.
2. Abra o terminal na pasta raiz do projeto.
3. Instale as dependências executando:
   npm install

4. Inicie o servidor de desenvolvimento executando:
   npm run dev

5. Acesse o link gerado no terminal (geralmente http://localhost:5173).

## Credenciais de Teste (Login)

Para acessar a área protegida, utilize as seguintes credenciais:
- **Usuário:** aluno
- **Senha:** 1234

## Funcionalidades Implementadas

* **Componentização (Etapa 1):** Interface estruturada em componentes reutilizáveis (Layout, Cabecalho, Rodape, Vitrine, ProdutoCard, Botao).
* **Estado, Hooks e API (Etapa 2):** Consumo da API DummyJSON com `useState` e `useEffect`, tratamento de carregamento/erros, e sistema de busca por texto e filtro por categorias.
* **Navegação SPA (Etapa 3):** Roteamento implementado com `react-router-dom`, contendo página inicial, página de detalhes dinâmicos do produto (`/produto/:id`) e página 404 (Not Found).
* **Autenticação e Proteção (Etapa 4):** Sistema de login simulado utilizando React Context API, rotas protegidas com redirecionamento e controle de estado na interface (Entrar/Sair).

* **Link do repositório no GitHub:** https://github.com/hellio2/tads-store