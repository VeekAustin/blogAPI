# Blog API

A RESTful backend for a blog platform, built with Node.js, Express, TypeScript, and MongoDB. Supports user authentication (JWT) and full CRUD for blog posts, with ownership-based access control.

## Features

- User registration with encrypted passwords (bcrypt)
- Login with JWT issuance
- Protected routes via JWT middleware
- Blog post CRUD, with create/update/delete restricted to authenticated users
- Post ownership enforcement (only the author can edit/delete their own posts)
- Centralized error handling middleware

## Tech Stack

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)

## Setup

1. Clone the repo and install dependencies:
   \`\`\`
   npm install
   \`\`\`

2. Create a `.env` file in the root with:
   \`\`\`
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   JWT_EXPIRES_IN=7d
   \`\`\`

3. Run in development:
   \`\`\`
   npm run dev
   \`\`\`

4. Build and run in production:
   \`\`\`
   npm run build
   npm start
   \`\`\`

## API Endpoints

### Auth

| Method | Endpoint             | Access | Description         |
|--------|-----------------------|--------|----------------------|
| POST   | `/api/auth/register`  | Public | Register a new user |
| POST   | `/api/auth/login`     | Public | Log in, receive JWT  |

### Posts

| Method | Endpoint          | Access              | Description              |
|--------|-------------------|---------------------|---------------------------|
| GET    | `/api/posts`      | Public               | Get all posts             |
| GET    | `/api/posts/:id`  | Public               | Get a single post         |
| POST   | `/api/posts`      | Private (JWT)        | Create a post              |
| PUT    | `/api/posts/:id`  | Private (owner only) | Update your own post      |
| DELETE | `/api/posts/:id`  | Private (owner only) | Delete your own post      |

## Authentication

Protected routes require a JWT in the `Authorization` header:

\`\`\`
Authorization: Bearer <your_token>
\`\`\`

Obtain a token by registering or logging in.

## Author

Victor Augustine Inieke (vAustin)
\`\`\`