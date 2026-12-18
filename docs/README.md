# taller-node

VTEX IO training example app (sessions 9 and 10). It is for teaching, not for production.

In one small app, it covers:

- how to read the shopper's **session** and **cookies** from Node;
- what **policies** are and which **token** the app uses;
- a **REST route** (`service.json` → `index.ts` → middlewares);
- a **GraphQL query and mutation** that reuse the same logic;
- **Master Data v2** with the `masterdata` builder (the schema lives in the code);
- **Master Data v1** with an entity created by hand in the admin.

## Structure

```
taller-node/
├── manifest.json                      builders, policies
├── masterdata/favorite/schema.json    v2 entity → experimentality_taller_node_favorite
├── graphql/schema.graphql             myFavorites, addFavorite
├── node/
│   ├── service.json                   routes /_v/workshop/*
│   ├── index.ts                       wires routes and resolvers to their middlewares
│   ├── clients/index.ts               IOClients + masterDataFor('favorite')
│   ├── services/session.ts            reads vtex_session, decodes vtex_segment, gets the user
│   ├── services/favorites.ts          v2 CRUD (used by REST and GraphQL)
│   ├── middlewares/                   showSession, requireLogin, favorites, contact (v1)
│   └── resolvers/index.ts
└── postman/taller-node.postman_collection.json
```

## Routes

| Method | Route | What it does | Login required |
|---|---|---|---|
| GET | `/_v/workshop/session` | Shows which cookies arrived and what the session says, without personal data | No |
| GET | `/_v/workshop/favorites` | Lists the shopper's favorites (MD v2) | Yes |
| POST | `/_v/workshop/favorites` | Creates a favorite `{ skuId, note }` (MD v2) | Yes |
| POST | `/_v/workshop/contact` | Saves a message in the v1 entity `TC` and returns only the id | Yes |

## Before linking

The source code was translated to English after the last link (16-dec, account `experimentality`, workspace `tallersirena`); the new version has not been linked. For another account, change `vendor` in `manifest.json`.

1. In the account admin, in Master Data v1, create the **`TC`** entity with the text fields `userId`, `email`, `subject` and `message`. If you use another acronym, change `V1_ENTITY` in `node/middlewares/contact.ts`.
2. `vtex login {account}` → `vtex use {workspace}` → `vtex link`.
3. Log in as a shopper at `https://{workspace}--{account}.myvtex.com`, copy the cookies from DevTools into the Postman variables and try it.

## Rules the example shows on purpose

- The user **always comes from the session** (`authentication.storeUserId`), never from the body or a parameter. Nobody can read or write someone else's data.
- Responses return the minimum: the contact endpoint returns only the id.
- The Session Manager is asked for **explicit keys**.
- No token or credential is in the code: the app uses its own token and the permissions of its policies.
