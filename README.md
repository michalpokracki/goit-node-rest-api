## GoIT Node.js Course Template Homework

Build a REST API for managing a contacts collection.

### Installation

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`.

### Endpoints

| Method | URL                  | Description                       |
| ------ | -------------------- | --------------------------------- |
| GET    | `/api/contacts`      | Get all contacts                  |
| GET    | `/api/contacts/:id`  | Get one contact by id             |
| POST   | `/api/contacts`      | Create a new contact              |
| PUT    | `/api/contacts/:id`  | Update an existing contact        |
| DELETE | `/api/contacts/:id`  | Remove a contact                  |

### Request body (POST / PUT)

```json
{
  "name": "Mango",
  "email": "mango@gmail.com",
  "phone": "322-22-22"
}
```
