# Project : ShopKart, a Console Shopping App

You've learned a lot by now. Variables, strings, operators, conditions, loops, functions, arrays, objects, classes and even getting data from the internet. Up till now you used each one on its own. In this project you use **all of them together** to build one real app.

The app runs in the browser. You talk to it with `prompt()` and `alert()`, and it prints tables and reports in the console (`F12` > Console). No HTML design and no CSS. Just JavaScript.

---

## The story

You're making a small shop app. When it opens, it pulls a list of products from the internet. Then the user sees a menu and can look around, search, add things to a cart, use a coupon and check out. When they're done, they pick Exit.

---

## Setup

1. Make a new folder called `project` inside `js sessions`.
2. Inside it, make `index.html` and `app.js`.
3. In `index.html`, load the script with `<script src="./app.js"></script>`.
4. Open `index.html` in the browser with the Console open.

---

## Step 1 : Get the products from the internet (Async)

Use **XMLHttpRequest**, the same way we did in `async/request.js`.

- URL : `https://dummyjson.com/products?limit=20`
- Listen for `readystatechange`.
- When `readyState` is 4 and `status` is 200, use `JSON.parse` on `responseText`. The products are inside `data.products`.
- If `readyState` is 4 but `status` is **not** 200 (or there's no internet), don't crash. Print `"Could not load products, using backup list"` and use a backup array of at least 5 products that you type yourself.

**Important :** `prompt()` freezes the page while it waits for you to type. So if you start the menu loop at the top of the file, the request never gets a chance to finish. **Start the menu from inside the callback**, after the products have arrived (or after you switch to the backup list).

---

## Step 2 : Classes

Make these classes:

**`Product`**

- constructor takes `id, title, category, price, stock, rating`
- method `label()` gives back one neat line like `#3  Red Lipstick ......  $12.99  (stock: 8)`. Use string methods like `padEnd()` and `toFixed()`.
- method `isInStock(qty)` gives back `true` or `false`

**`Person`**

- constructor takes `name, email`
- method `greet()` prints `Welcome, <name>!`

**`Customer extends Person`**

- constructor takes `name, email, wallet`. Call `super(name, email)` first.
- has its own `cart` property, which starts as an empty array `[]`

**Mixin**

- Make a plain object `Printable` with a method `printTable()` that does `console.table(this.cart)`.
- Copy it into `Customer` with `Object.assign(Customer.prototype, Printable)`.

When products arrive from the API, turn every plain object into a `Product` object using `.map()` and `new Product(...)`.

---

## Step 3 : Sign up the customer (Strings + Conditions + Loops)

Before the menu shows, ask for:

| Field  | Rules                                           |
| ------ | ----------------------------------------------- |
| Name   | not empty after `trim()`, at least 3 letters    |
| Email  | must have one `@` and a `.` after it, no spaces |
| Wallet | a number, more than 0                           |

Keep asking until each one is right, and tell the user **which rule** failed. Keep the rules in an array like we did in `loops.md` task 1 (each rule has a `test` function and a `message`). One loop checks any field. You should not write 3 separate loops.

Make the uppercase-first version of the name for display (`"rohan"` becomes `"Rohan"`) using `charAt`, `toUpperCase` and `slice`.

---

## Step 4 : The menu (Arrays of objects + while loop)

Build the menu the same way as the bank menu in `loops.js` : an `actions` array where each item has a `label` and a `run` function. Adding a new option should only mean adding one more object to the list.

| #   | Option             | What it does                                                                                                                                                                                          | Must use                                                 |
| --- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | Show all products  | Print every product's `label()`                                                                                                                                                                       | `forEach`                                                |
| 2   | Search by name     | Ask for a word, show products whose title has it, ignoring capital letters                                                                                                                            | `filter`, `toLowerCase`, `includes`                      |
| 3   | Filter by category | Show the list of categories with no repeats, ask for one, show those products                                                                                                                         | `map`, `filter`, `includes` or `indexOf`                 |
| 4   | Sort by price      | Ask "low" or "high", print sorted. Don't mess up the original list                                                                                                                                    | `[...products]` or `slice()`, then `sort((a, b) => ...)` |
| 5   | Add to cart        | Ask for product id and quantity. Check the id exists, quantity is a whole number above 0, and there is enough stock. If the item is already in the cart, add to its quantity, don't make a second row | `find`, `findIndex`, `Number.isInteger`                  |
| 6   | View cart          | Show each item, quantity and line total, then the cart total                                                                                                                                          | `printTable()` from the mixin, `map`, `reduce`           |
| 7   | Remove from cart   | Ask for product id, remove that row                                                                                                                                                                   | `findIndex`, `splice`                                    |
| 8   | Apply coupon       | Look the code up in a `coupons` object                                                                                                                                                                | object lookup, `??`, ternary                             |
| 9   | Checkout           | See the rules below                                                                                                                                                                                   | everything                                               |
| 10  | Shop stats         | See the rules below                                                                                                                                                                                   | `reduce`, `some`, `every`                                |
| 11  | Exit               | Say bye with the customer's name and stop                                                                                                                                                             | `break`                                                  |

Wrong menu input (letters, 0, 99, 2.5) must show an error and bring the menu back. Clicking Cancel should close the app.

---

## Step 5 : Coupons (Objects + Conditions)

```js
const coupons = {
    SAVE10: { type: "percent", value: 10, minCart: 0 },
    SAVE25: { type: "percent", value: 25, minCart: 500 },
    FLAT50: { type: "flat", value: 50, minCart: 200 },
};
```

- Make the typed code uppercase and `trim()` it first, so `" save10 "` still works.
- If the code doesn't exist, say `"Invalid coupon"`. Use `??`.
- If the cart total is under `minCart`, say how much more they need to spend.
- Use a ternary to work out the discount for `"percent"` vs `"flat"`.
- Only one coupon at a time. A new one replaces the old one.

---

## Step 6 : Checkout (Operators + Rule tables)

1. If the cart is empty, say so and go back to the menu.
2. Subtotal = sum of `price * qty` for every item (`reduce`).
3. Take away the coupon discount, if any.
4. Shipping comes from a **rule table**, not an if/else chain:
    ```js
    const shippingRules = [
        { max: 100, fee: 15 },
        { max: 500, fee: 5 },
        { max: Infinity, fee: 0 },
    ];
    ```
    Use `.find()` to pick the right row.
5. Add 18% tax on (subtotal minus discount).
6. If the final amount is more than the customer's wallet, say `"Not enough money in wallet"` and stop the checkout.
7. If it's fine : take the money from the wallet, lower the `stock` of every product bought, empty the cart, and print a bill in the console like this:

```
========== SHOPKART BILL ==========
Customer : Rohan (rohan@mail.com)
-----------------------------------
Red Lipstick      x2       $25.98
Mascara           x1        $9.99
-----------------------------------
Subtotal                   $35.97
Coupon (SAVE10)            -$3.60
Shipping                   $15.00
Tax (18%)                   $5.83
-----------------------------------
TOTAL                      $53.20
Wallet left               $946.80
===================================
```

Every amount should show 2 decimal places (`toFixed(2)`) and the columns should line up (`padEnd` / `padStart`).

---

## Step 7 : Shop stats (reduce, some, every)

Print these:

- Total number of products
- Average price (use `reduce`, then divide)
- Most expensive and cheapest product (`reduce` or `sort`)
- How many products in each category, as an object like `{ beauty: 5, furniture: 5 }`. Use `reduce` with `{}` as the starting value, just like the letter counter in `array.js`.
- `"Is any product out of stock?"` (`some`)
- `"Are all products rated above 3?"` (`every`)

---

## Rules (read these twice)

1. **No long if/else chains for things that are really data.** Shipping, coupons and sign-up rules go in arrays or objects. Your loop or function should not change when the data changes.
2. Use `const` for things that never get a new value and `let` for things that do. No `var`.
3. Use template literals (`` `${}` ``) for messages, not `+` everywhere.
4. Every `run` function in the menu should be short. If it gets long, move parts into their own helper functions.
5. Use at least **one callback that you wrote yourself**. For example, a `askUntilValid(question, rules)` function, or a `printList(items, formatFn)` function where you pass in how each item should look.
6. The app must never crash or show `NaN` or `undefined` to the user, whatever they type.
7. Write comments in your own words above every function, saying what it does.

---

## Topics checklist

Tick each one when you've used it. You need all of them.

- [ ] Variables (`let`, `const`) and data types
- [ ] String methods : `trim`, `toLowerCase`, `toUpperCase`, `includes`, `slice`, `charAt`, `padEnd`, `padStart`, `split`
- [ ] Template literals
- [ ] Arithmetic, comparison and logical operators (`&&`, `||`, `!`)
- [ ] `??` and ternary `? :`
- [ ] `if / else`
- [ ] `for` loop and `while` loop, with `break` and `continue`
- [ ] Normal functions and arrow functions
- [ ] A callback you wrote yourself
- [ ] Array methods : `push`, `splice`, `forEach`, `map`, `filter`, `find`, `findIndex`, `sort`, `reduce`, `some`, `every`, `join`
- [ ] Objects : dot and bracket notation, objects inside arrays, a lookup object
- [ ] Class with `constructor` and methods
- [ ] `extends` and `super`
- [ ] Mixin with `Object.assign(... .prototype, ...)`
- [ ] `XMLHttpRequest`, `readyState`, `status`, `JSON.parse`
- [ ] Handling the case when the request fails

---

## Bonus (only if you finish everything above)

1. **Undo last action** : keep an array of what the cart looked like before each change, and add a menu option to go back one step.
2. **Order history** : after each checkout, save the bill as an object in a `history` array, and add a menu option that shows past orders.
3. **Low stock warning** : after checkout, print every product with stock under 5.
4. **Wishlist** : a second list on the `Customer`, with "add to wishlist" and "move wishlist item to cart".

---

## How you'll be marked

| Part                                                                | Marks   |
| ------------------------------------------------------------------- | ------- |
| Products load from API, and the backup list works when it fails     | 15      |
| Classes, inheritance and the mixin are used properly                | 15      |
| Sign-up checks with a rule array                                    | 10      |
| Menu built from data, handles wrong input                           | 10      |
| Search, filter, sort                                                | 10      |
| Cart add / view / remove, with stock checks                         | 15      |
| Coupons and checkout bill are correct                               | 15      |
| Stats                                                               | 5       |
| Clean code : names that make sense, comments, no repeating yourself | 5       |
| **Total**                                                           | **100** |

---

## Testing it yourself before you submit

Try all of these. Every one should give a sensible message, not a crash:

- Type `abc`, `0`, `-5`, `2.5` and `99` in the menu
- Add a product id that doesn't exist
- Add more quantity than the stock
- Add the same product twice (it should become one row)
- Use coupon `save25` on a small cart
- Check out with an empty cart
- Check out with a total bigger than the wallet
- Turn off your Wi-Fi and reload (the backup list should load)

---

## Submit

Push your `project` folder to GitHub with at least **5 commits** as you build it (not one big commit at the end). Good commit messages, like `add cart remove option`, not `update`.

All the best!
