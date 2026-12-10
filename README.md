# 🧪 QA Starter Portfolio

Este repositório contém a automação de testes do meu portfólio de Quality Assurance, construída a partir dos conhecimentos adquiridos na trilha **QA Starter (Qazando)**.

O objetivo do projeto é demonstrar a aplicação prática do ciclo de vida de testes, desde a documentação e gestão até a automação Web (E2E) e de API.

---

<img width="1902" height="1044" alt="Teste-1" src="https://github.com/user-attachments/assets/6136c297-f549-4dc0-89a5-763b5799df81" />

---

## 🚀 Tecnologias e Ferramentas Utilizadas

*   **Automação:** JavaScript, CodeceptJS, Playwright
*   **Metodologia:** BDD (Behavior-Driven Development) com Gherkin
*   **Testes de API:** CodeceptJS + REST + JSONResponse
*   **Gestão de Testes:** Jira e Qase
*   **CI/CD:** GitHub Actions

## 🎯 O que está sendo testado?

*   **Web E2E (SauceDemo):**
    *   Login com credenciais válidas.
    *   Adição de produto ao carrinho de compras.
*   **API (JSONPlaceholder):**
    *   Consulta de usuário por ID (validação de status code e response body).

## 🏗️ Estrutura do Projeto

*   `features/`: Especificações BDD escritas em Gherkin (Web e API).
*   `step_definitions/`: Código de automação (JavaScript) que implementa os passos do Gherkin.
*   `docs/gestao-de-testes/`: Evidências e documentação do Jira e Qase (rastreabilidade).
*   `.github/workflows/`: Configuração do pipeline de Integração Contínua (CI).

## ⚙️ Pré-requisitos e Como Executar

1. Clone o repositório e instale as dependências:
   ```bash
   npm ci

2. Instale os navegadores do Playwright (necessário para os testes Web):
   ```
   npx playwright install chromium

3. Execute a suíte completa de testes:
   ```
   npx codeceptjs run --steps

 (Dica: Para ver o passo a passo detalhado de cada cenário no terminal, adicione a flag --steps ao final do comando).  

---

## 📊 Status do Pipeline

[![QA Automation Tests](https://github.com/abdallahleandro/qa-starter-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/abdallahleandro/qa-starter-portfolio/actions/workflows/ci.yml)

> **Nota:** O selo acima indica se a esteira de testes (CI) está passando na branch `main`. Se o selo não carregar imediatamente, [clique aqui para ver o status atual no GitHub Actions](https://github.com/abdallahleandro/qa-starter-portfolio/actions).
