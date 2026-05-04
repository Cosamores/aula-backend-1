# ⚙️ Back-end: Construindo uma API com MVC

Bem-vindo ao "cérebro" da aplicação! O Back-end é onde as regras de negócio vivem e onde os dados são processados e armazenados de forma centralizada.

## 🏗️ O Padrão MVC

Para não deixar o código bagunçado, usamos o padrão **MVC (Model-View-Controller)**. Imagine um restaurante:

1.  **Model (O Estoque/Cozinha)**: É onde os dados moram. No arquivo `src/models/nameModel.js`, definimos como nossa lista de nomes é guardada e alterada.
2.  **Controller (O Garçom)**: Ele recebe o pedido do cliente (o Front-end) e decide o que fazer. No arquivo `src/controllers/nameController.js`, temos a lógica: "Se pedirem a lista, eu pego no Model e devolvo um JSON".
3.  **View (O Prato Pronto)**: Em APIs, a "View" é geralmente o formato **JSON** que enviamos de volta para o navegador.
4.  **Routes (O Cardápio)**: Define quais endereços (URLs) o cliente pode acessar. Está em `src/routes/nameRoutes.js`.

## 🛠️ Tecnologias Utilizadas

- **Node.js**: O ambiente que permite rodar JavaScript fora do navegador.
- **Express**: Um framework que facilita muito a criação de rotas e o gerenciamento de requisições.
- **CORS**: Um mecanismo de segurança que configuramos para permitir que o nosso Front-end consiga falar com este servidor.

## 🚀 Como Clonar e Rodar

1.  **Clone o repositório**:
    ```bash
    git clone https://github.com/Cosamores/aula-backend-1.git
    ```
2.  **Acesse a pasta**:
    ```bash
    cd aula-backend-1
    ```
3.  **Instale as dependências**:
    ```bash
    npm install
    ```
4.  **Ligue o servidor**:
    ```bash
    npm run start
    ```

## 🔍 O que observar?

Tente acessar [http://localhost:3000/api/names](http://localhost:3000/api/names) diretamente no seu navegador. Você verá a lista de nomes pura, em formato de texto (JSON). É exatamente isso que o Front-end lê para mostrar os nomes na tela!

---
*Explorar o Back-end é entender como a internet funciona por trás das cortinas.*
