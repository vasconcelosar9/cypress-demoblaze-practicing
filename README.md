# Cypress – Projeto de Estudo e Treinamento

## 📌 Sobre o projeto

Este projeto tem como objetivo **servir como material de estudo e treinamento** para aprimorar minhas habilidades em **automação de testes E2E com Cypress**.

⚠️ **Importante**:  
Este **não é um projeto completo de automação em nível corporativo** e **não contempla todos os níveis de teste esperados** (como testes de API isolados, testes de contrato, mocks avançados, testes de acessibilidade, etc.).

O foco está em:
- Exercitar boas práticas
- Entender fluxo de testes E2E em aplicações web
- Trabalhar com comandos customizados, fixtures e validações de UI

O site utilizado para os testes é o **Demoblaze** (https://demoblaze.com) (site público de demonstração).

---

## 🧪 Tecnologias utilizadas

- [Cypress](https://docs.cypress.io/guides/overview/why-cypress)
- JavaScript
- Node.js

---

## 📁 Estrutura do projeto

```
cypress
├─ e2e
│  ├─ cart.cy.js
│  ├─ login.cy.js
│  ├─ product.cy.js
│  └─ products_list.cy.js
│
├─ fixtures
│  ├─ messages.json
│  ├─ order.json
│  └─ users.json
│
├─ support
│  ├─ commands.js
│  └─ e2e.js
│
└─ (demais arquivos padrão do Cypress)
```

## 📂 Descrição das pastas e arquivos
```cypress/e2e```

🔹 Contém as specs de testes E2E, organizadas por contexto funcional:

```login.cy.js```

🔹 Testes relacionados ao login

🔹 Login com sucesso

🔹 Login inválido

🔹 Campos obrigatórios não preenchidos

```products_list.cy.js```

🔹 Navegação no carrossel de produtos

🔹 Logout

🔹 Validação de comportamento da lista inicial de produtos

```product.cy.js```

🔹 Acesso à página de detalhe de um produto

🔹 Validação de que o produto acessado corresponde ao item clicado

```cart.cy.js```

🔹 Adição de produto ao carrinho

🔹 Remoção de item do carrinho

🔹 Acesso ao checkout

🔹 Finalização da compra


### cypress/fixtures

🔹 Contém dados estáticos utilizados nos testes, evitando hardcode e facilitando a manutenção.

```users.json```

🔹 Usuário válido para login

🔹 Usuários inválidos para cenários negativos

```order.json```

🔹 Dados utilizados no formulário de compra (checkout)

```messages.json```

🔹 Mensagens esperadas exibidas pela aplicação

### cypress/support
Arquivos que contém comandos customizados do Cypress, criados para:

🔹 Centralizar fluxos repetidos (login, navegação, carrinho)

🔹 Melhorar a legibilidade dos testes

🔹 Evitar duplicação de código

🔹 Manter os testes mais organizados


### e2e.js
Arquivo padrão do Cypress para configurações globais e inicialização dos testes

## ▶️Como executar os testes
Instalar dependências
```npm install```

Abrir o Cypress em modo interativo
```npx cypress open```

Executar todos os testes em modo headless
```npx cypress run```

Executar uma spec específica
```npx cypress run --spec "cypress/e2e/cart.cy.js"```

## 📝Observações finais

🔹 Este projeto evolui conforme o aprendizado

🔹 O código prioriza clareza, entendimento e estabilidade

🔹 Algumas decisões foram tomadas propositalmente com foco didático

🔹 O site Demoblaze apresenta algumas inconsistências, tratadas nos testes quando necessário

🔹 O objetivo principal é aprendizado contínuo, não cobertura total de cenários
