# 🧪 Testes End-to-End com Playwright – Trabalho Final

Este projeto contém **testes End-to-End (E2E)** desenvolvidos com **Playwright**, seguindo as etapas propostas no trabalho da disciplina.  
Os testes automatizam fluxos reais no site **Phooto Brasil**, simulando o comportamento de um usuário no processo de navegação e compra.

---

# Equipe
- Eduardo Augusto
- João Paulo
- João Pedro
- José Hilton
- Wyddenberg Thallys

---

## 📂 Estrutura do Projeto

```
/e2e
 ├── abrir_categoria.spec.js
 ├── abrir_subcategoria.spec.js
 └── add_ao_carrinho.spec.js
/playwright.config.js
/package.json
/README.md
```

---

## 🚀 1. Pré-requisitos

Antes de rodar o projeto, certifique-se de que seu ambiente possui:

- **Node.js 16+**
- **npm** ou **yarn**
- Sistema operacional Windows, Linux ou macOS

Verifique:
```sh
node -v
npm -v
```

Caso não tenha, baixe em:  
🔗 https://nodejs.org/

---

## 📦 2. Instalação do Projeto

Dentro da pasta do trabalho, instale as dependências:

```sh
npm install
```

---

## ▶️ 3. Como rodar os testes

### 🟣 Rodar todos os testes:

```sh
npx playwright test --headed --debug
```

### 🟢 Rodar um teste específico:

```sh
npx playwright test e2e/abrir_categoria.spec.js
```

---

## 👁️ 4. Abrir o relatório visual (HTML Report)

Após rodar os testes, abra o relatório visual:

```sh
npx playwright show-report
```

---

## 🧭 5. Sobre os testes criados

### **1️⃣ abrir_categoria.spec.js**
Fluxo:
- Acessa `/fotolivros/`
- Valida que a categoria carregou com itens visíveis

### **2️⃣ abrir_subcategoria.spec.js**
Fluxo:
- Entra em Fotolivros
- Abre “Capa Revista”
- Abre “Revista 13x14cm”
- Valida produto

### **3️⃣ add_ao_carrinho.spec.js**
Fluxo completo:
- Acessa produto “Vale 101 Fotos”
- Clica para adicionar
- Fecha modal de upsell
- Valida carrinho com item adicionado

---

## 🧪 6. Rodando em modo UI

```sh
npx playwright test --ui
```

Permite depuração visual.

---

## 🛠️ 7. Configurações

O arquivo principal é:

```
playwright.config.js
```

## 📌 Observações

- Os testes não requerem login.
- Caso o site mude, seletores podem precisar ser ajustados.
- Fluxos implementados garantem auto-wait e estabilidade.
