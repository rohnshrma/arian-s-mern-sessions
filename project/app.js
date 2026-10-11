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

request.addEventListener("readystatechange", () => {
    if (request.readyState === 4 && request.status === 200) {
        items = JSON.parse(request.responseText)?.products;
        console.log(items);
    }
    if (request.readyState === 4 && request.status !== 200) {
        items = backupItems;
        console.log("Could not load products, using backup list:");
        console.log(items);
    }
});

request.open("GET", url);
request.send();
