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

request.addEventListener("readystatechange", () => {
    if (request.readyState === 4 && request.status === 200) {
        items = JSON.parse(request.responseText)?.products;
        console.log(items);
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
        console.log(products);
        // start menu here
    }
    if (request.readyState === 4 && request.status !== 200) {
        items = backupItems;
        console.log("Could not load products, using backup list:");
        console.log(items);
        // start menu here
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
        console.log(
            `#${this.id}: ${this.title} $${this.price.toFixed(2)} (${this.stock} available)`,
            // add padding dots
        );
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
    }
}

const Printable = {
    printTable() {
        console.table(this.cart);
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
                test: (value) => value?.match(/\p{L}/gu).length >= 3,
                failMessage: `Name must contain at least 3 characters.`,
            },
        ],
        cleaningSteps: [
            (value) => value.trim(),
            (value) =>
                value.charAt(0).toUpperCase() + value.slice(1).toLowerCase(),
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
                test: (value) => value?.match(/@/g).length === 1,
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
    // how to insert into a class instead of this generic object?
});
