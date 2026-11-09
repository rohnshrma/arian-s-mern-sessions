# Inventory Management App

Build a small inventory manager for a stock room. Use the same stack and the same project layout as the P-TDL to-do app. Only the subject changes: tasks become products.

You are not given any code. Use the P-TDL project as your reference.

## What it should do

- List all products, newest first
- Add a product (name, quantity, price, category)
- Edit a product
- Delete a product
- Highlight products with quantity below 5
- Show the total number of products and the total stock value (quantity x price)
- Show a message when there are no products

## What you will use

Express, EJS, PostgreSQL (`pg`), `dotenv`, `morgan`, `method-override`, ES modules.

## Folder structure

```
inventory-app/
  .env
  .gitignore
  package.json
  server.js
  config/db.js
  models/productModel.js
  controllers/productController.js
  routes/productRoutes.js
  views/index.ejs
  public/style.css
```

## How a request flows

```
Browser form
   -> server.js (middleware)
   -> routes/       decides which controller runs
   -> controllers/  reads req, calls the model, sends the response
   -> models/       runs the SQL through the pool from config/db.js
   <- controller redirects back to the list, or renders the view
```

Each layer has one job. Routes only route, controllers only handle the request and response, models only talk to the database.

## Routes

| Method | Path | Does |
| ------ | ---- | ---- |
| GET | /inventory | show the list |
| POST | /inventory | add a product |
| PUT | /inventory/:id | update a product |
| DELETE | /inventory/:id | delete a product |

Browsers can only send GET and POST from a form. Look at how P-TDL gets PUT and DELETE working.

## Hints

- **Setup:** make a `products` table yourself. It needs `id`, `name`, `quantity`, `price` and `category`. Keep a `.sql` file in the repo with your table.
- **Middleware order in `server.js`:** think about what has to be loaded first. `db.js` reads `process.env` the moment it is imported.
- **Model:** one function per operation (get all, get one, create, update, delete). Pass values with `$1`, `$2`, never by joining strings. `RETURNING` needs a column list or `*`.
- **Controller:** wrap each one in `try` / `catch`. Check the input before saving (empty name, negative quantity or price).
- **After add, edit and delete:** redirect to the list instead of rendering. Look up why.
- **View:** the edit form can live inside a `<details>` element, so no JavaScript is needed. Use a conditional for the empty state and a conditional class for low stock.
- **Summary:** you can work it out in JavaScript with `reduce`, or in SQL with `SUM`.

## Bonus

- Search by name with a query string
- Filter by category
- Sort by name, quantity or price

## Before you submit

- It runs with `npm start`
- Add, edit and delete all work
- `.env` is in `.gitignore`
- The folder structure matches the one above
- Comment your code
