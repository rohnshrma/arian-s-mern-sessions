const url = "https://dummyjson.com/products?limit=20";
const request = new XMLHttpRequest();
let items = [];
const backupItems = [
    {
        availabilityStatus: "In Stock",
        brand: "Essence",
        category: "beauty",
        description:
            "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
        dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
        discountPercentage: 10.48,
        id: 1,
        images: [
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        ],
        meta: {
            createdAt: "2025-10-09T14:47:01.588Z",
            updatedAt: "2026-05-23T11:27:41.868Z",
            barcode: "5784719087687",
        },
        minimumOrderQuantity: 48,
        price: 9.99,
        rating: 2.56,
        returnPolicy: "No return policy",
        reviews: "No reviews yet",
        shippingInformation: "Ships in 3-5 business days",
        sku: "BEA-ESS-ESS-001",
        stock: 99,
        tags: ["beauty", "mascara"],
        thumbnail:
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
        title: "Essence Mascara Lash Princess",
        warrantyInformation: "1 week warranty",
        weight: 4,
    },
    {
        availabilityStatus: "In Stock",
        brand: "Essence",
        category: "beauty",
        description:
            "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
        dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
        discountPercentage: 10.48,
        id: 1,
        images: [
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        ],
        meta: {
            createdAt: "2025-10-09T14:47:01.588Z",
            updatedAt: "2026-05-23T11:27:41.868Z",
            barcode: "5784719087687",
        },
        minimumOrderQuantity: 48,
        price: 9.99,
        rating: 2.56,
        returnPolicy: "No return policy",
        reviews: "No reviews yet",
        shippingInformation: "Ships in 3-5 business days",
        sku: "BEA-ESS-ESS-001",
        stock: 99,
        tags: ["beauty", "mascara"],
        thumbnail:
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
        title: "Essence Mascara Lash Princess",
        warrantyInformation: "1 week warranty",
        weight: 4,
    },
    {
        availabilityStatus: "In Stock",
        brand: "Essence",
        category: "beauty",
        description:
            "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
        dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
        discountPercentage: 10.48,
        id: 1,
        images: [
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        ],
        meta: {
            createdAt: "2025-10-09T14:47:01.588Z",
            updatedAt: "2026-05-23T11:27:41.868Z",
            barcode: "5784719087687",
        },
        minimumOrderQuantity: 48,
        price: 9.99,
        rating: 2.56,
        returnPolicy: "No return policy",
        reviews: "No reviews yet",
        shippingInformation: "Ships in 3-5 business days",
        sku: "BEA-ESS-ESS-001",
        stock: 99,
        tags: ["beauty", "mascara"],
        thumbnail:
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
        title: "Essence Mascara Lash Princess",
        warrantyInformation: "1 week warranty",
        weight: 4,
    },
    {
        availabilityStatus: "In Stock",
        brand: "Essence",
        category: "beauty",
        description:
            "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
        dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
        discountPercentage: 10.48,
        id: 1,
        images: [
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        ],
        meta: {
            createdAt: "2025-10-09T14:47:01.588Z",
            updatedAt: "2026-05-23T11:27:41.868Z",
            barcode: "5784719087687",
        },
        minimumOrderQuantity: 48,
        price: 9.99,
        rating: 2.56,
        returnPolicy: "No return policy",
        reviews: "No reviews yet",
        shippingInformation: "Ships in 3-5 business days",
        sku: "BEA-ESS-ESS-001",
        stock: 99,
        tags: ["beauty", "mascara"],
        thumbnail:
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
        title: "Essence Mascara Lash Princess",
        warrantyInformation: "1 week warranty",
        weight: 4,
    },
    {
        availabilityStatus: "In Stock",
        brand: "Essence",
        category: "beauty",
        description:
            "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
        dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
        discountPercentage: 10.48,
        id: 1,
        images: [
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        ],
        meta: {
            createdAt: "2025-10-09T14:47:01.588Z",
            updatedAt: "2026-05-23T11:27:41.868Z",
            barcode: "5784719087687",
        },
        minimumOrderQuantity: 48,
        price: 9.99,
        rating: 2.56,
        returnPolicy: "No return policy",
        reviews: "No reviews yet",
        shippingInformation: "Ships in 3-5 business days",
        sku: "BEA-ESS-ESS-001",
        stock: 99,
        tags: ["beauty", "mascara"],
        thumbnail:
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
        title: "Essence Mascara Lash Princess",
        warrantyInformation: "1 week warranty",
        weight: 4,
    },
];
let products = [];

const coupons = {
    SAVE10: { type: "percent", value: 10, minCart: 0 },
    SAVE25: { type: "percent", value: 25, minCart: 500 },
    FLAT50: { type: "flat", value: 50, minCart: 200 },
};

const shippingRules = [
    { max: 100, fee: 15 },
    { max: 500, fee: 5 },
    { max: Infinity, fee: 0 },
];

request.addEventListener(`readystatechange`, () => {
    if (request.readyState === 4 && request.status === 200) {
        items = JSON.parse(request.responseText)?.products;
    }
    if (request.readyState === 4 && request.status !== 200) {
        items = backupItems;
        console.log("Could not load products, using backup list.");
    }
    if (request.readyState === 4) {
        products = items.map(
            (item) =>
                new Product(
                    item.id,
                    item.title,
                    item.category,
                    item.price,
                    item.stock,
                    item.rating,
                ),
        );
        const user = initializeUser();
        runMenu(user);
    }
});

request.open("GET", url);
request.send();

class Product {
    constructor(id, title, category, price, stock, rating) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.price = price;
        this.stock = stock;
        this.rating = rating;
    }

    label() {
        let textLeft = `#${this.id}: ${this.title}`;
        let textRight = `$${this.price.toFixed(2)} (${this.stock} available)`;
        return `${textLeft} ${`.`.repeat(5)} ${textRight}`;
    }

    isInStock(qty) {
        this.stock > 0;
    }
}

class Person {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    greet() {
        console.log(`Welcome, ${this.name}!`);
    }
}

class Customer extends Person {
    constructor(name, email, wallet) {
        super(name, email);
        this.wallet = wallet;
        this.cart = [];
        this.subtotal = 0;
        this.coupon = {};
        this.couponName = ``;
        this.discount = 0;
        this.grandTotal = 0;
        this.taxPerc = 18;
        this.taxes = 0;
        this.shipping = 0;
    }
}

const Printable = {
    printTable() {
        console.table(this.cart);
        // must it be so particular to this.cart?
    },
};

Object.assign(Customer.prototype, Printable);

const customerEntrySteps = [
    {
        prompt: `Name`,
        example: `Roger`,
        validations: [
            {
                test: (value) => value?.trim().length !== 0,
                failMessage: `Name cannot be empty after trim.`,
            },
            {
                test: (value) => value?.match(/\p{L}/gu)?.length >= 3,
                failMessage: `Name must contain at least 3 characters.`,
            },
        ],
        cleaningSteps: [
            (value) => value.trim(),
            (value) => capitalizeFirstLetter(value),
        ],
    },
    {
        prompt: `Email`,
        example: `roger@email.com`,
        validations: [
            {
                test: (value) => !value?.includes(` `),
                failMessage: `Email cannot contain spaces.`,
            },
            {
                test: (value) => value?.match(/@/g)?.length === 1,
                failMessage: `Email must contain exactly one '@'.`,
            },
            {
                test: (value) => value?.split(`@`)[1].includes(`.`),
                failMessage: `Email must have at least one '.' after '@'.`,
            },
        ],
    },
    {
        prompt: `Wallet`,
        example: `100`,
        validations: [
            {
                test: (value) => !isNaN(+value),
                failMessage: `Wallet must be a number.`,
            },
            {
                test: (value) => +value > 0,
                failMessage: `Wallet must be greater than zero.`,
            },
        ],
    },
];

function initializeUser() {
    let customerInit = {};

    customerEntrySteps.forEach((step) => {
        let input = prompt(step.prompt, step.example);
        while (true) {
            let isValid = true;
            for (const validation of step.validations) {
                if (!validation.test(input)) {
                    isValid = false;
                    alert(validation.failMessage);
                    break;
                }
            }
            if (isValid) {
                break;
            }
            input = prompt(step.prompt, step.example);
        }
        step?.cleaningSteps?.forEach((cleaningStep) => {
            input = cleaningStep(input);
        });
        customerInit[step.prompt.toLowerCase()] = input;
    });

    let user = new Customer(
        customerInit.name,
        customerInit.email,
        customerInit.wallet,
    );

    return user;
}

function capitalizeFirstLetter(text) {
    if (typeof text === `string`) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }
}

function buildDisplayStr(
    inputArray,
    key = ``,
    emptyMessage = ``,
    printMethod = ``,
    ...methodArgs
) {
    let outputArray = [];
    if (printMethod === ``) {
        outputArray = inputArray.map((input) => input[key] ?? input);
        return outputArray.length !== 0 ? outputArray.join(`\n`) : emptyMessage;
    } else {
        return inputArray
            .map((item) => item[printMethod](...methodArgs))
            .join(`\n`);
    }
}

function lookup(query, findInArray, field = ``) {
    const cleanQuery = query.trim().toLowerCase();
    return findInArray.filter((elt) => {
        const obj = elt[field] ?? elt;
        if (typeof obj === `string`) {
            return obj.toLowerCase().includes(cleanQuery);
        }
    });
}

function distinctArray(inputArray, field = ``) {
    return inputArray.filter(
        (value, index, self) =>
            index ===
            self.findIndex((v) => (v[field] ?? v) === (value[field] ?? value)),
    );
}

function calcSubtotal(user) {
    user.subtotal = user.cart.reduce((pv, cv) => pv + cv.total, 0);
    calcShipping(user);
    calcTaxes(user);
    bounceDiscount(user);
}

function calcShipping(user) {
    let ship = shippingRules.find((rule) => user.subtotal < rule.max).fee;
    user.shipping = ship;
}

function calcTaxes(user) {
    let tx = (user.subtotal * user.taxPerc) / 100;
    user.taxes = tx;
}

function bounceDiscount(user, useCoupon = user.coupon, couponName) {
    if (
        Object.entries(useCoupon).length === 0 ||
        user.subtotal >= useCoupon.minCart
    ) {
        if (useCoupon !== user.coupon) {
            // updated coupon
            user.coupon = useCoupon;
            user.couponName = couponName;
            alert(`Coupon '${couponName}' applied.`);
        }
        calcDiscount(user);
    } else {
        if (useCoupon === user.coupon) {
            // updated cart
            alert(`The old coupon (${user.couponName}) no longer applies.`);
        } else {
            // updated coupon
            alert(
                `Spend $${(useCoupon.minCart - user.subtotal).toFixed(2)} more to apply '${couponName}' coupon.`,
            );
        }
        user.coupon = {};
        user.couponName = ``;
        calcDiscount(user);
    }
}

function calcDiscount(user) {
    user.discount =
        user.coupon.type === `percent`
            ? (user.subtotal * user.coupon.value) / 100
            : (user.coupon?.value ?? 0);
    calcGrandTotal(user);
}

function calcGrandTotal(user) {
    let gra = user.subtotal + user.shipping + user.taxes - user.discount;
    user.grandTotal = gra;
}

function buildReceipt(user) {
    // hideous
    let h1 = `SHOPKART BILL`;
    let h2 = `Customer: ${user.name} (${user.email})`;
    let lines = user.cart
        .map((row) => `${row.item} ... x${row.qty} ... $${row.total}`)
        .join(`\n`);
    let st = `Subtotal ... $${user.subtotal.toFixed(2)}`;
    let cp = `Coupon (${user.couponName}) ... $${user.discount.toFixed(2)}`;
    let sh = `Shipping ... $${user.shipping.toFixed(2)}`;
    let tx = `Tax (${user.taxPerc}%) ... $${user.taxes.toFixed(2)}`;
    let to = `TOTAL ... $${user.grandTotal.toFixed(2)}`;
    let wl = `Wallet left ... $${(user.wallet - user.grandTotal).toFixed(2)}`;

    console.log(h1);
    console.log(h2);
    console.log(lines);
    console.log(st);
    console.log(cp);
    console.log(sh);
    console.log(tx);
    console.log(to);
    console.log(wl);
}

function resetUser(user, deduct) {
    user.wallet -= deduct;
    user.cart = [];
    user.subtotal = 0;
    user.coupon = {};
    user.couponName = ``;
    user.discount = 0;
    user.grandTotal = 0;
    user.taxes = 0;
    user.shipping = 0;
}

const actions = [
    {
        label: `Show all products`,
        run: () => {
            // products.forEach((product) => console.log(product.title));
            alert(buildDisplayStr(products, ``, `No products.`, `label`));
        },
    },
    {
        label: `Search by name`,
        run: () => {
            let search = prompt(`Search word`);
            let searchResults = lookup(search, products, `title`);
            alert(buildDisplayStr(searchResults, ``, `0 results.`, `label`));
        },
    },
    {
        label: `Filter by category`,
        run: () => {
            let cats = distinctArray(products, `category`);
            let catStr = buildDisplayStr(cats, `category`, `No categories.`);
            let catPromptMessage = `Choose a category:\n\n${catStr}`;
            let catInput = prompt(catPromptMessage, cats[0].category);
            let validCat = cats.map((cat) => cat.category).includes(catInput);

            if (validCat) {
                let catItems = lookup(catInput, products, `category`);
                alert(buildDisplayStr(catItems, ``, `0 results.`, `label`));
            } else {
                alert(`Invalid category. (Type the complete word.)`);
            }
        },
    },
    {
        label: `Sort by price`,
        run: () => {
            let sort = prompt(`Sort low or high?`, `high`).trim().toLowerCase();
            let sorted = [];
            if (sort !== `low` && sort !== `high`) {
                alert(`Invalid. Input 'high' or 'low'.`);
            } else {
                switch (sort) {
                    case `low`: {
                        sorted = [...products].sort(
                            (a, b) => a.price - b.price,
                        );
                        break;
                    }
                    case `high`: {
                        sorted = [...products].sort(
                            (a, b) => b.price - a.price,
                        );
                        break;
                    }
                }
                let sortedStr = buildDisplayStr(sorted, ``, ``, `label`);
                alert(`Product titles, sorted ${sort}:\n\n${sortedStr}`);
            }
        },
    },
    {
        // so ugly, is there a cleaner way?
        label: `Add to cart`,
        run: (user) => {
            let idInput = +prompt(`Which ID?`).trim();
            let qtyInput = +prompt(`How many?`);
            let item = products.find((product) => product.id == idInput);
            if (!products.some((product) => product.id == idInput)) {
                alert(`ID doesn't exist.`);
            } else if (!(qtyInput > 0)) {
                alert(`Quantity must be greater than 0.`);
            } else if (!Number.isInteger(qtyInput)) {
                alert(`Quantity must an integer.`);
            } else if (item.stock < qtyInput) {
                alert(
                    `Quantity requested (${qtyInput}) exceeds stock (${item.stock}).`,
                );
            } else {
                let cart = user.cart;
                let itemIndex = cart.findIndex((row) => row.id == idInput);
                if (itemIndex !== -1) {
                    user.cart[itemIndex].qty += qtyInput;
                    user.cart[itemIndex].total += item.price * qtyInput;
                } else {
                    user.cart.push({
                        id: idInput,
                        item: item.title,
                        qty: qtyInput,
                        total: qtyInput * item.price,
                    });
                }
                alert(
                    `Added ${qtyInput} units of ${idInput}: ${item.title} to cart.`,
                );
                calcSubtotal(user);
            }
        },
    },
    {
        label: `View cart`,
        run: (user) => {
            // can't destructure because printTable belongs to the customer, not to the cart?
            user.printTable();
            console.log(`Subtotal: $${user.subtotal}.`);
            console.log(`Shipping: $${user.shipping}.`);
            console.log(`Taxes: $${user.taxes}.`);
            console.log(`Discounts: $${user.discount}.`);
            console.log(`Grand Total: $${user.grandTotal}.`);
        },
    },
    {
        label: `Remove from cart`,
        run: (user) => {
            // can't destructure because printTable belongs to the customer, not to the cart?
            let inputID = +prompt(`Which item ID to remove from cart?`);
            let cartIndex = user.cart.findIndex((row) => row.id == inputID);
            if (cartIndex === -1) {
                alert(`Item with ID ${inputID} not found in cart!`);
            } else {
                user.cart.splice(cartIndex, 1);
                alert(`Item with ID ${inputID} removed from cart.`);
                calcSubtotal(user);
            }
        },
    },
    {
        label: `Apply coupon`,
        run: (user) => {
            let couponInput = prompt(`Enter coupon code`).trim().toUpperCase();
            const selectedCoupon = coupons[couponInput];
            if (selectedCoupon === undefined) {
                alert(`Invalid coupon.`);
            } else {
                bounceDiscount(user, selectedCoupon, couponInput);
            }
        },
    },
    {
        label: `Checkout`,
        run: (user) => {
            if (user.cart.length === 0) {
                alert(`Cart empty.`);
            } else if (user.grandTotal > user.wallet) {
                alert(`Not enough money in wallet.`);
            } else {
                user.cart.forEach((row) => {
                    products.find((pr) => pr.id === row.id).stock -= 1;
                });
                buildReceipt(user);
                resetUser(user, user.grandTotal);
            }
        },
    },
    {
        label: `Stats`,
        run: () => {
            const stats = [
                {
                    label: `Number of products`,
                    calc: () => products.reduce((pv, cv) => pv + 1, 0),
                },
                {
                    label: `Average price`,
                    calc: () => {
                        let numProducts = products.reduce(
                            (pv, cv) => pv + 1,
                            0,
                        );
                        let totalPrice = products.reduce(
                            (pv, cv) => pv + cv.price,
                            0,
                        );
                        return `$${(totalPrice / numProducts).toFixed(2)}`;
                    },
                },
                {
                    label: `Most expensive product`,
                    calc: () => {
                        let obj = products
                            .sort((a, b) => a.price - b.price)
                            .at(0);
                        return `${obj.title} ($${obj.price})`;
                    },
                },
                {
                    label: `Least expensive product`,
                    calc: () => {
                        let obj = products
                            .sort((a, b) => a.price - b.price)
                            .at(-1);
                        return `${obj.title} ($${obj.price})`;
                    },
                },
                {
                    label: `Products per category`,
                    calc: () => {
                        let obj = products.reduce((pv, cv) => {
                            let cat = cv.category;
                            if (pv[cat]) {
                                pv[cat] += 1;
                            } else {
                                pv[cat] = 1;
                            }
                            return pv;
                        }, {});
                        let entries = Object.entries(obj);
                        return entries.map(
                            (entry) => `${entry[0]}: ${entry[1]}`,
                        ).join`, `;
                    },
                },
                {
                    label: `Is any product out of stock?`,
                    calc: () =>
                        products.some((p) => !p.isInStock) ? `Yes` : `No`,
                },
                {
                    label: `Are all products rated above 3?`,
                    calc: () =>
                        products.every((p) => p.rating > 3) ? `Yes` : `No`,
                },
            ];
            let statsArr = stats.map(
                (stat) => `${stat.label}: ${stat.calc()}.`,
            );
            console.log(statsArr.join(`\n`));
        },
    },
    {
        label: `Exit`,
        exit: true,
    },
];

function runMenu(...args) {
    while (true) {
        let menu = `Choose an option:\n\n`;
        actions.forEach(
            (action, index) => (menu += `${index + 1}. ${action.label}\n`),
        );
        let input = prompt(menu);
        if (input == null) {
            break;
        }
        let choice = Number(input);
        if (
            !Number.isInteger(choice) ||
            choice < 1 ||
            choice > actions.length
        ) {
            alert(
                `Invalid Choice. Enter an integer from 1 to ${actions.length}.`,
            );
            continue;
        }
        let action = actions[choice - 1];
        if (action.exit) {
            alert("Thank you. Bye!");
            break;
        }
        action.run(...args);
    }
}
