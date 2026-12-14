# internship-graphql-api

> **Deprecated — unmaintained.** This repository is retained solely as a historical portfolio project. The former Heroku deployment is no longer available; the instructions below are for local reference, not a supported service.

### Setting up the Development Environment

* Install **`docker`** and **`docker-compose`**.
* Install **Node.js** (20.19+, 22.13+, or 24.11+ in the supported release lines) and **Yarn Classic**.
* Add **VSCode** extensions for **`eslint`** and **`prettier`**.
* Adjust **`eslint`** settings in **VSCode**.
```
"editor.formatOnSave": false,
"eslint.autoFixOnSave": true,
"eslint.validate": [
  "javascript",
  "javascriptreact",
  {
    "language": "typescript",
    "autoFix": true
  },
  {
    "language": "typescriptreact",
    "autoFix": true
  }
]
```
* Run **`yarn`** to install the dependencies

### Running the Application

* Run **`docker-compose up -d`** to start MongoDB and Redis, and **`docker-compose down`** to stop them.
* Run **`yarn start`** to start the **API Server**. Open `/graphql` in a browser for Apollo Sandbox.
* Set `MONGODB_URI` to connect to a different database; it is required in production. Set `REDIS_URL` to override the local Redis connection.
* For GraphQL requests sent via HTTP GET, include the `Apollo-Require-Preflight: true` header. JSON POST requests use `Content-Type: application/json`.

### Checking the API

* Run **`yarn lint`** to type-check and lint without modifying files.
* Run **`yarn test`** to exercise the GraphQL API contract without starting MongoDB or Redis.