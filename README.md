# 🍽️ The Global Kitchen API

A RESTful API for managing a digital cookbook, built with Node.js, Express, and MongoDB.

## Tech Stack

- **Runtime:** Node.js v24.14.1
- **Framework:** Express.js v5
- **Database:** MongoDB v8.2.6 (Local) via Mongoose ODM
- **Configuration:** dotenv

## Features

- Full CRUD operations on recipe documents
- Category-based filtering with query parameters
- Schema-level data validation (required fields, enums, number constraints)
- MongoDB indexing on frequently queried fields (category, title)
- Global error handling with meaningful HTTP status codes
- Async/await throughout — non-blocking I/O
- 3-Tier Architecture (Routes → Controllers → Services → Models)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/recipes | Get all recipes |
| GET | /api/recipes?category=Dinner | Filter recipes by category |
| GET | /api/recipes/:id | Get a single recipe |
| POST | /api/recipes | Create a new recipe |
| PATCH | /api/recipes/:id | Update specific fields |
| DELETE | /api/recipes/:id | Delete a recipe |

## Installation & Setup

1. Clone the repository:
```bash
   git clone [your-repo-url]
   cd global-kitchen-recipe
```

2. Install dependencies:
```bash
   npm install
```

3. Create a `.env` file in the root directory: