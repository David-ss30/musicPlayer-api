# Music Player API

API REST desenvolvida para catalogar músicas por artista e tocar música. O projeto permite consultar, cadastrar, atualizar e remover artistas e músicas, ouvir as músicas por streaming e autenticar usuários.


## Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **HTTP:** módulo nativo do Node.js para criação do servidor e gerenciamento das requisições.
- **MySQL 8:** sistema de gerenciamento do banco de dados.
- **mysql2:** biblioteca para conexão e consultas ao MySQL.
- **dotenv:** gerenciamento de variáveis de ambiente.
- **bcrypt:** criptografia de senhas.
- **Thunder Client:** ferramenta utilizada para testar os endpoints da API.

## Funcionalidades

- Listagem, consulta por ID, cadastro, atualização e exclusão de artistas.
- Listagem, consulta por ID, cadastro, atualização e exclusão de músicas.
- Filtro de músicas por artista.
- Consulta de músicas com o nome do artista utilizando JOIN.
- Player: reprodução do áudio de cada música por streaming.
- Cadastro e autenticação de usuários.
- Controle de acesso por autenticação e nível de permissão.
- Armazenamento seguro de senhas com bcrypt.
- Gerenciamento de sessões por tokens.

## Requisitos

Para executar o projeto, é necessário ter instalado:

- Node.js.
- MySQL 8.
- Git (opcional, para clonar o repositório).

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone https://github.com/David-ss30/tema-api.git
```

Entre na pasta do projeto:

```bash
cd tema-api
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o banco de dados

No MySQL Workbench, execute os scripts na seguinte ordem:

1. `database/schema.sql`
2. `database/seed.sql`

O primeiro script cria a estrutura do banco de dados e suas tabelas. O segundo insere os dados iniciais utilizados nos testes.

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, seguindo o modelo do `.env.example`:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=music_player
DB_PORT=3306
```

Substitua `sua_senha` pela senha configurada no seu MySQL.

**Importante:** o arquivo `.env` contém informações privadas e não deve ser enviado ao GitHub.

### 5. Adicionar os arquivos de áudio

Crie a pasta `storage/` na raiz do projeto e coloque os arquivos de áudio com os nomes usados no `seed.sql`:

- `song-01.mp3`
- `song-02.mp3`
- `song-03.mp3`
- `song-04.mp3`

Os arquivos `.mp3` não são enviados ao GitHub por causa de direitos autorais. Depois de subir a API, abra `http://localhost:3000/songs/1/stream` no navegador para ouvir a primeira música.

### 6. Executar a API

```bash
npm run dev
```

Se a conexão com o banco de dados for realizada corretamente, o servidor apresentará as mensagens:

```text
MySQL conectado com sucesso!
Music Player API running at http://localhost:3000
```

A API estará disponível em:

`http://localhost:3000`

## Estrutura do projeto

```text
tema-api/
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── docs/
│   ├── mer.png
│   ├── der.png
│   └── collection/
│       └── music-player-thunder-collection.json
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── artist-controller.js
│   │   ├── auth-controller.js
│   │   └── song-controller.js
│   │
│   ├── models/
│   │   ├── artist-model.js
│   │   ├── session-model.js
│   │   ├── song-model.js
│   │   └── user-model.js
│   │
│   ├── routes/
│   │   ├── index.js
│   │   ├── artist-routes.js
│   │   ├── auth-routes.js
│   │   └── song-routes.js
│   │
│   ├── security/
│   │   └── auth.js
│   │
│   ├── utils/
│   │   ├── http.js
│   │   └── handle-error.js
│   │
│   └── server.js
│
├── storage/
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Arquitetura do projeto

O projeto utiliza uma arquitetura em camadas para separar as responsabilidades e facilitar a manutenção do código.

- **Config:** configurações de conexão com o banco de dados.
- **Routes:** definição das rotas e dos métodos HTTP aceitos.
- **Controllers:** tratamento das requisições, validação dos dados e definição das respostas.
- **Models:** comunicação com o banco de dados e execução das consultas SQL.
- **Security:** autenticação e verificação das permissões dos usuários.
- **Utils:** funções auxiliares para respostas HTTP, leitura do corpo das requisições e tratamento de erros.
- **Server:** inicialização do servidor HTTP.

A utilização dessa organização permite separar as regras de negócio, o acesso aos dados e o gerenciamento das requisições. Com isso, cada alteração tem um lugar certo para ser feita: uma mudança no banco afeta só os models, uma regra de validação afeta só os controllers e uma nova URL afeta só as rotas. Como o SQL fica todo nos models, também fica fácil conferir que todas as consultas usam `?` (prepared statement).

## Base URL

```text
http://localhost:3000
```

## Endpoints da API

### Artistas

| Método | Rota | Comportamento esperado |
|---|---|---|
| GET | `/artists` | Lista todos os artistas. Status 200. |
| GET | `/artists/:id` | Retorna um artista pelo ID. Status 200 ou 404. |
| POST | `/artists` | Cadastra um artista. Status 201 ou 400. |
| PUT | `/artists/:id` | Atualiza um artista. Status 200, 400 ou 404. |
| DELETE | `/artists/:id` | Remove um artista. Status 200, 404 ou 409 (artista com músicas). |

### Músicas

| Método | Rota | Comportamento esperado |
|---|---|---|
| GET | `/songs` | Lista todas as músicas. Status 200. |
| GET | `/songs?artist=1` | Filtra as músicas por artista. Status 200 ou 400. |
| GET | `/songs/details` | Retorna as músicas com o nome do artista utilizando JOIN. Status 200. |
| GET | `/songs/:id` | Retorna uma música pelo ID. Status 200 ou 404. |
| GET | `/songs/:id/stream` | Toca o áudio da música. Status 200 ou 404. |
| POST | `/songs` | Cadastra uma música. Status 201 ou 400. |
| PUT | `/songs/:id` | Atualiza uma música. Status 200, 400 ou 404. |
| DELETE | `/songs/:id` | Remove uma música. Status 200 ou 404. |

### Autenticação

| Método | Rota | Comportamento esperado |
|---|---|---|
| POST | `/auth/register` | Cadastra um novo usuário. Status 201, 400 ou 409. |
| POST | `/auth/login` | Autentica o usuário e retorna um token. Status 200 ou 401. |

## Exemplos de requisições

### Listagem de músicas com artista (JOIN)

**GET** `/songs/details`

Resposta (200):

```json
[
  {
    "id": 1,
    "title": "Juna",
    "releaseYear": 2024,
    "durationSeconds": 195,
    "artist": "Clairo"
  }
]
```

### Consulta de música por ID

**GET** `/songs/1`

Resposta (200):

```json
{
  "id": 1,
  "title": "Juna",
  "releaseYear": 2024,
  "durationSeconds": 195,
  "filePath": "storage/song-01.mp3",
  "artistId": 1
}
```

Resposta quando não existe (404):

```json
{ "error": "Song not found" }
```

### Cadastro de música

**POST** `/songs`

```json
{
  "title": "Sample Song",
  "releaseYear": 2020,
  "durationSeconds": 180,
  "filePath": "storage/song-05.mp3",
  "artistId": 4
}
```

Resposta (201):

```json
{
  "id": 5,
  "title": "Sample Song",
  "releaseYear": 2020,
  "durationSeconds": 180,
  "filePath": "storage/song-05.mp3",
  "artistId": 4
}
```

### Atualização de artista

**PUT** `/artists/5`

```json
{
  "name": "Tim Maia",
  "country": "Brasil"
}
```

Resposta (200):

```json
{ "id": 5, "name": "Tim Maia", "country": "Brasil" }
```

### Ouvir uma música (player)

**GET** `/songs/1/stream`

Essa rota devolve o arquivo de áudio em vez de JSON. A forma mais simples de ouvir é abrir o endereço no navegador:

```text
http://localhost:3000/songs/1/stream
```

O navegador mostra um player de áudio na própria página. A API busca no banco o caminho do arquivo da música (`file_path`) e envia o `.mp3` da pasta `storage/`.

Resposta (200):

```text
Content-Type: audio/mpeg
```

Se a música não existir no banco, ou se o arquivo não estiver na pasta `storage/`, a resposta é 404 em JSON:

```json
{ "error": "Audio file not found" }
```

### Exclusão de música

**DELETE** `/songs/5`

Resposta (200):

```json
{ "message": "Song deleted" }
```

### Cadastro de usuário

**POST** `/auth/register`

```json
{
  "name": "Maria Silva",
  "email": "maria@example.com",
  "password": "secret123"
}
```

### Login

**POST** `/auth/login`

```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

O login retorna um token de autenticação que deve ser enviado no cabeçalho `Authorization` das requisições protegidas.

Formato:

```text
Authorization: Bearer SEU_TOKEN
```

## Autenticação e permissões

O Music Player utiliza autenticação baseada em tokens.

As senhas são armazenadas com hash gerado pelo bcrypt. Os tokens de sessão são gerados aleatoriamente e armazenados no banco de dados em formato hash.

Existem dois níveis de usuário:

- **user:** pode consultar artistas e músicas e ouvir as músicas.
- **admin:** possui permissão para cadastrar, atualizar e excluir artistas e músicas.

As rotas de escrita exigem autenticação e permissão de administrador. O `seed.sql` cria dois usuários de teste:

| E-mail | Senha | Nível |
|---|---|---|
| `admin@example.com` | `admin123` | admin |
| `user@example.com` | `user1234` | user |

## Status HTTP utilizados

Todas as respostas usam `Content-Type: application/json; charset=utf-8`, exceto o áudio do player. Os erros seguem o formato `{ "error": "mensagem" }`.

| Status | Significado |
|---|---|
| 200 | Requisição realizada com sucesso. |
| 201 | Registro criado com sucesso. |
| 400 | Dados inválidos ou requisição incorreta. |
| 401 | Usuário não autenticado. |
| 403 | Usuário sem permissão para realizar a operação. |
| 404 | Rota ou registro não encontrado. |
| 405 | Método HTTP não permitido para a rota (com o cabeçalho `Allow`). |
| 409 | Conflito: e-mail já cadastrado ou artista com músicas. |
| 500 | Erro interno inesperado do servidor. |

## Banco de dados

O banco de dados `music_player` possui quatro tabelas:

- `artists`: armazena os artistas.
- `songs`: armazena as músicas e o caminho do arquivo de áudio.
- `users`: armazena os usuários.
- `sessions`: armazena as sessões de autenticação.

Relacionamentos:

- **artists 1:N songs:** um artista tem várias músicas, e cada música pertence a um único artista (`songs.artist_id`).
- **users 1:N sessions:** cada login cria uma sessão para o usuário (`sessions.user_id`).

Os relacionamentos entre as tabelas utilizam chaves primárias e estrangeiras, garantindo a integridade dos dados.

## Testes

Os endpoints foram testados utilizando o Thunder Client, com requisições HTTP e envio de dados no formato JSON.

A coleção de testes está disponível em:

`docs/collection/music-player-thunder-collection.json`

Para importar, abra o Thunder Client no VS Code, vá em **Collections**, clique no menu (☰) e escolha **Import**. As requisições usam a variável `{{baseUrl}}`. Crie um ambiente em **Env** com a variável `baseUrl` valendo `http://localhost:3000`. Os logins salvam os tokens `adminToken` e `userToken` nesse ambiente.

## Documentação do modelo de dados

### MER (Modelo Entidade-Relacionamento)

![MER](docs/mer.png)

### DER (Diagrama Entidade-Relacionamento)

![DER](docs/der.png)

## Referências

NODE.JS. **Node.js documentation**. Disponível em: https://nodejs.org/docs/latest/api/. Acesso em: 12 dez. 2026.

MYSQL. **MySQL 8.0 Reference Manual**. Disponível em: https://dev.mysql.com/doc/refman/8.0/en/. Acesso em: 12 dez. 2026.

NPM. **mysql2**. Disponível em: https://www.npmjs.com/package/mysql2. Acesso em: 12 dez. 2026.

NPM. **dotenv**. Disponível em: https://www.npmjs.com/package/dotenv. Acesso em: 12 dez. 2026.

NPM. **bcrypt**. Disponível em: https://www.npmjs.com/package/bcrypt. Acesso em: 12 dez. 2026.

Estrutura **linguagem-de-servidor**. Disponível em: https://github.com/professor-correa/linguagem-de-servidor/tree/develop. Acesso em: 12 dez. 2026.

## Declaração de uso de inteligência artificial

```
ANTHROPIC. Claude (Claude Opus 5.5). Ferramenta de inteligência artificial generativa.
Data de uso: 12 dez. 2026.
Finalidade: Correção de erros na escrita e otimização do codigo, criação da documentação com base no exemplo "linguagem-de-servidor", criação de metodos não conhecidos, criação do arquivo der(Não consegui criar pelo workbeanch) e testes da api.
Arquivos impactados: Todo o documento.
```
