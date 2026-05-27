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
- **MySQL**: O banco de dados que passa a guardar os nomes com persistência.

## 🗄️ Etapa Didática: Da Memória para o Banco

Para ensinar a transição do projeto, siga esta ordem com os alunos:

1. Comece com a versão em memória e mostre o problema: ao reiniciar o servidor, a lista some.
2. Crie o banco no MySQL Workbench, por exemplo `name_list_db`.
3. Crie a tabela `names` com `id` e `name`.
4. Explique a função do arquivo `src/config/db.js`: ele abre a conexão e garante a tabela.
5. Mostre que o `Model` deixou de usar array e agora usa `SELECT`, `INSERT` e `DELETE`.
6. Mostre que o `Controller` virou assíncrono porque agora depende de consulta ao banco.
7. No front-end, a lista continua igual, mas cada item agora usa `id` para remover o registro correto.

Exemplo de SQL para criar a tabela:

```sql
CREATE TABLE IF NOT EXISTS names (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Se quiser começar com dados de exemplo:

```sql
INSERT INTO names (name) VALUES ('Ana'), ('Beto'), ('Carlos');
```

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
4.  **Crie o banco no MySQL Workbench**:
    - Nome sugerido: `name_list_db`
    - Rode o SQL da tabela mostrado acima
5.  **Configure as variáveis de ambiente**:
    - Crie um arquivo `.env` na raiz do projeto
    - Exemplo:
    ```bash
    PORT=3000
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=sua_senha
    DB_NAME=name_list_db
    DB_PORT=3306
    ```
6.  **Ligue o servidor**:
    ```bash
    npm run start
    ```

## 🔍 O que observar?

Tente acessar [http://localhost:3000/api/names](http://localhost:3000/api/names) diretamente no seu navegador. Você verá a lista de nomes em JSON, vinda do MySQL. É exatamente isso que o Front-end lê para mostrar os nomes na tela!

---
*Explorar o Back-end é entender como a internet funciona por trás das cortinas.*
