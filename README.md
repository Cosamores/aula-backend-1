# ⚙️ Back-end: Construindo uma API com MVC

Bem-vindo ao núcleo da aplicação. É aqui que os dados deixam de viver só na memória e passam a ser organizados, consultados e preservados de forma centralizada.

## 🏗️ O Padrão MVC

Para não deixar o código bagunçado, usamos o padrão **MVC (Model-View-Controller)**. Pense nele como uma cozinha bem organizada:

1.  **Model (O estoque)**: É onde os dados moram. Em `src/models/nameModel.js`, definimos como a lista de nomes é consultada e alterada.
2.  **Controller (O atendimento)**: Recebe a requisição do Front-end e decide o que fazer. Em `src/controllers/nameController.js`, fica a lógica de leitura, criação e remoção.
3.  **View (O prato pronto)**: Em APIs, a resposta normalmente é um JSON que volta para o navegador.
4.  **Routes (O cardápio)**: Define quais endereços (URLs) o cliente pode acessar. Está em `src/routes/nameRoutes.js`.

## 🛠️ Tecnologias Utilizadas

- **Node.js**: O ambiente que permite rodar JavaScript fora do navegador.
- **Express**: Um framework que facilita muito a criação de rotas e o gerenciamento de requisições.
- **CORS**: Um mecanismo de segurança que configuramos para permitir que o nosso Front-end consiga falar com este servidor.
- **MySQL**: O banco de dados que guarda os nomes com persistência.

## 🗄️ Etapa Didática: Da Memória para o Banco

Este é o roteiro sugerido para a aula:

1. Comece pela versão em memória e mostre o problema: ao reiniciar o servidor, a lista desaparece.
2. Crie o banco no MySQL Workbench, por exemplo `name_list_db`.
3. Crie a tabela `names` com `id` e `name`.
4. Explique o papel de `src/config/db.js`: ele abre a conexão e garante que a tabela exista.
5. Mostre que o `Model` deixou de usar array e agora usa `SELECT`, `INSERT` e `DELETE`.
6. Mostre que o `Controller` virou assíncrono porque agora depende do banco.
7. No Front-end, a tela continua igual, mas cada item agora usa `id` para remover o registro correto.

Objetivo pedagógico:

- Entender a diferença entre dado temporário e dado persistente.
- Perceber por que o backend existe.
- Ver, na prática, como o Front-end conversa com a API e a API conversa com o banco.

Exemplo de SQL para criar a tabela:

```sql
CREATE TABLE IF NOT EXISTS names (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Se quiser começar com dados de exemplo (Insert já é realizado na inicialização do banco, mas aqui está o SQL caso queira rodar manualmente):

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
    DB_PASSWORD=sua_senha_ou_vazia_se_nao_tem
    DB_NAME=name_list_db
    DB_PORT=3306
    ```
6.  **Ligue o servidor**:
    ```bash
    npm run start
    ```

## 🔍 O que observar?

Tente acessar [http://localhost:3000/api/names](http://localhost:3000/api/names) diretamente no navegador. Você verá a lista de nomes em JSON, vinda do MySQL. É exatamente isso que o Front-end lê para mostrar os nomes na tela.

---
*Explorar o Back-end é acender a luz sobre o que acontece por trás das telas.*
