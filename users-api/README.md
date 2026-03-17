## Users API

API REST para **cadastro e gerenciamento de usuários** desenvolvida com **NestJS** e **MongoDB**.

O projeto demonstra conceitos importantes de backend como:

- Arquitetura modular
- Injeção de dependência
- Programação Orientada a Objetos (POO)
- Integração com banco de dados

---

### Tecnologias

- NestJS
- TypeScript
- Node.js
- MongoDB
- Mongoose

---

### Arquitetura

A aplicação segue a arquitetura típica do NestJS:

```
Request
   ↓
Controller
   ↓
Service
   ↓
Repository / Model
   ↓
Database (MongoDB)
```

### Descrição das camadas

| Camada             | Responsabilidade         |
| ------------------ | ------------------------ |
| Controller         | Recebe requisições HTTP  |
| Service            | Contém regras de negócio |
| Repository / Model | Acesso ao banco de dados |
| Database           | Persistência dos dados   |

---

### Estrutura do Projeto

```
src
 ├── config
 │   └── database.config.ts
 │
 ├── users
 │   ├── dto
 │   │   └── create-user.dto.ts
 │   │
 │   ├── schemas
 │   │   └── user.schema.ts
 │   │
 │   ├── users.controller.ts
 │   ├── users.service.ts
 │   └── users.module.ts
 │
 ├── app.module.ts
 └── main.ts
```

---

### Instalação

Clone o repositório:

```bash
git clone https://github.com/mclaudiany/users-api.git
```

Entre na pasta do projeto:

```bash
cd users-api
```

Instale as dependências:

```bash
npm install
```

---

### Configuração de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```
PORT=3000
MONGO_URI=mongodb://usuario:senha@localhost:27017
MONGO_DB=usersdb
```

---

### Rodando a aplicação

Modo desenvolvimento:

```bash
npm run start:dev
```

Aplicação disponível em:

```
http://localhost:3000
```

---

### Endpoints da API

#### Criar usuário

**POST**

```
/users
```

Body:

```json
{
  "name": "João",
  "email": "joao@email.com",
  "cpf": "10010010011",
  "age": 30
}
```

---

#### Buscar todos usuários

**GET**

```
/users
```

---

#### Buscar usuário por ID

**GET**

```
/users/:id
```

---

#### Buscar usuários por nome

**GET**

```
/users/name/:name
```

---

#### Atualizar usuário

**PUT**

```
/users/:id
```

Body:

```json
{
  "name": "João Silva"
}
```

---

#### Deletar usuário por nome

**DELETE**

```
/users/name/:name
```

---

### Exemplo de resposta

```json
{
  "message": "Usuários removidos"
}
```

---

### Testes

Rodar testes:

```bash
npm run test
```

---

### Conceitos aplicados

Este projeto utiliza conceitos importantes do NestJS:

- Arquitetura modular
- Injeção de dependência
- DTOs
- Schemas com Mongoose
- Configuração com variáveis de ambiente
---

#### Licença
MIT