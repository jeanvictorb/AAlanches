# 🍔 A&A Lanches - Catálogo Virtual

Um catálogo digital mobile-first, elegante e de alta conversão, desenvolvido para a lanchonete **A&A Lanches**. O sistema foi projetado para oferecer uma experiência de usuário premium em dispositivos móveis, com foco total no fechamento de pedidos via WhatsApp.

![Banner do Projeto](public/assets/logo.png)

## ✨ Funcionalidades

- 🌑 **Design Premium Dark Mode**: Interface moderna inspirada em tendências como Glassmorphism e Neumorphism.
- 📱 **Mobile-First**: Otimizado para navegação fluida em smartphones.
- 🛠️ **Customização de Lanches**: Sistema de "Adicionais" (Gourmet) e campo de observações para cada item.
- 🛒 **Carrinho Dinâmico**: Badge em tempo real e resumo detalhado dos itens selecionados.
- 🛵 **Fluxo de Checkout Inteligente**:
  - Seleção entre **Retirada** e **Delivery**.
  - Cálculo de troco automático para pagamentos em dinheiro.
  - Endereço condicional (aparece apenas quando necessário).
  - Aviso de taxa de entrega variável por região.
- 💬 **Integração total com WhatsApp**: Gera uma mensagem formatada com emojis, itens detalhados, extras, observações e dados do cliente.

## 🚀 Tecnologias Utilizadas

- **Vite**: Para um ambiente de desenvolvimento ultra-rápido.
- **HTML5 & Vanilla CSS**: CSS puro para máximo controle estético e performance.
- **JavaScript (ES6+)**: Lógica robusta sem dependências pesadas.
- **Ionicons**: Conjunto de ícones premium e escaláveis.

## 📦 Como Rodar o Projeto Locally

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/aealanches.git
   ```

2. **Entre na pasta do projeto**:
   ```bash
   cd AeALanches
   ```

3. **Instale as dependências**:
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

5. **Acesse no navegador**:
   O Vite informará o link (geralmente `http://localhost:5173`).

## 📁 Estrutura de Arquivos

```text
AeALanches/
├── public/
│   └── assets/        # Logos e fotos dos produtos geradas por IA
├── src/
│   ├── main.js        # Lógica central e dados do cardápio
│   └── style.css      # Estilos premium (Dark Mode)
├── index.html         # Estrutura principal
└── README.md          # Este arquivo
```

## 📸 Demonstração

| Catálogo Principal | Customização de Itens | Checkout & WhatsApp |
| :---: | :---: | :---: |
| ![Catálogo] | ![Drawer] | ![Checkout] |

> [!TIP]
> Para atualizar os produtos ou preços, basta editar o array `MENU` no arquivo `src/main.js`.

---

Desenvolvido com ❤️ para **A&A Lanches**.
📞 Contato: +55 (45) 99953-3682
