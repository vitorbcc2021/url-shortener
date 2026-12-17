# URL Shortener Backend

Backend for the URL Shortener project, built with Node.js, Express, MongoDB, and JWT authentication. The API lets registered users create and manage their own shortened URLs.

Frontend repository: [url-shortener-frontend](https://github.com/vitorbcc2021/url-shortener-frontend).

## Features

- User registration and username/password login
- JWT authentication (two-hour tokens; recruiter demo tokens expire after 30 minutes)
- Create, list, update, and delete URLs belonging to the authenticated user
- Public redirect from a short code to its original URL
- Recruiter demo login and endpoint to clear that account’s URLs
- Interactive OpenAPI documentation with Swagger UI

## Requirements

- Node.js and npm
- MongoDB connection string

## Run locally

```sh
git clone https://github.com/vitorbcc2021/url-shortener-backend.git
cd url-shortener-backend
npm install
```

Create a `.env` file in the project root:

```env
PORT=3000
SECRET=replace_with_a_long_random_jwt_secret
MONGO_URI=mongodb_connection_string
SERVER=http://localhost:3000
```

`MONGO_URI` is the environment variable used by the database connection code. `SERVER` is optional and controls the base URL shown in Swagger; when omitted, Swagger uses `http://localhost:<PORT>`.

Start the server:

```sh
npm run dev
```

For a regular start, use `npm start`. The API listens on port 3000 by default. `npm run dev` uses Nodemon.

## API documentation

- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `http://localhost:3000/swagger.json`
- Deployed Swagger UI: [url-shortener-1x3f.onrender.com/api-docs](https://url-shortener-1x3f.onrender.com/api-docs/)

Authenticated routes accept `Authorization: Bearer <token>`. Register or log in to receive a token, then use the **Authorize** button in Swagger UI. Registration requires `username`, `password`, and `confirmPassword`. URL creation uses `originalUrl`; URL updates use `newUrl`.

## Routes

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | Register and receive a JWT |
| `POST` | `/auth/login` | Public | Log in and receive a JWT |
| `GET` | `/auth/recruiter` | Public | Get a 30-minute token for the preconfigured recruiter account |
| `POST` | `/` | JWT | Create a shortened URL |
| `GET` | `/urls` | JWT | List the authenticated user’s URLs |
| `GET` | `/{shortUrl}` | Public | Redirect to the original URL |
| `PUT` | `/{shortUrl}` | JWT | Update an owned URL |
| `DELETE` | `/{shortUrl}` | JWT | Delete an owned URL |
| `DELETE` | `/delRecruiterUrls` | JWT | Delete all URLs owned by the authenticated account |

The recruiter login depends on a `Recruiter-Profile` user already existing in MongoDB. JWT protected routes are role-restricted to `client` and `admin` accounts. URL short codes are generated from a range of 0 to 10,000; collisions can cause creation to fail because short codes must be unique.

## Project layout

```text
controllers/  Request handlers
docs/         OpenAPI definition, components, and Swagger UI setup
dto/          Request data shaping and registration validation
middlewares/  JWT authentication and role authorization
models/       Mongoose user and URL models
routes/       Express route definitions
utils/        MongoDB connection helper
server.js     Application entry point
```

## Dependencies

Express, Mongoose, bcrypt, jsonwebtoken, dotenv, cors, hyperdyperid, swagger-jsdoc, swagger-ui-express, and Nodemon for development.

## Contact

Open an issue or visit [vitorbcc2021 on GitHub](https://github.com/vitorbcc2021).
