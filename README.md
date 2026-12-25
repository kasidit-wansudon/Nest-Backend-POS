# Nest-Backend-POS

A study project from August 2024: a small API for a restaurant point of sale, made to learn NestJS with MongoDB and a Jenkins pipeline. Not finished and not maintained.

## What is there

Create, read, update and delete for three collections, all through one shared base controller and service:

| Path | Content |
|---|---|
| `/recipes` | recipes with ingredients and times |
| `/items` | products with a price, can point to a recipe |
| `/order` | orders with items and quantities |

`GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` for each. The models are described in [ORDER.md](ORDER.md) (Thai).

There is no login, `totalAmount` of an order is taken from the request without checking it, and invalid input answers with status 500. `pipeline.groovy` was written for a Jenkins on Windows and was not checked again.

## Run

Needs Node.js, pnpm and a MongoDB (last checked with Node 22 and pnpm 9 in December 2026).

```sh
pnpm install
pnpm run build
pnpm run start:prod     # http://localhost:3000
```

It uses `mongodb://localhost:27017/nest-pos`; set `MONGODB_URI` for another database and `PORT` for another port. Browsers may call it only from `http://localhost:3001`.

```sh
pnpm run test:e2e       # one test: the start page answers. Needs the MongoDB too
```

The dependencies are from 2024 and have known security problems, so do not put this online. The matching screen is [Next-Frontend-POS](https://github.com/kasidit-wansudon/Next-Frontend-POS); the two were never connected.
