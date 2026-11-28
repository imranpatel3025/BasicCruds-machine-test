import { Iproducts } from "../model/product.model";

export const products: Array<Iproducts> = [
    {
        id: "P001",
        productName: "iPhone 15",
        
        rating: 4,
        imgUrl: "https://m.media-amazon.com/images/I/71d7rfSl0wL.jpg",
        description: "Apple iPhone 15 with 128GB storage and advanced camera.",
        
        isAvailable: true

    },
    {
        id: "P002",
        productName: "Samsung Galaxy S24",
        
        rating: 3,
        imgUrl: "https://m.media-amazon.com/images/I/71CXhVhpM0L.jpg",
        description: "Samsung smartphone with AMOLED display and powerful camera.",
        
        isAvailable: false

    },
    {
        id: "P003",
        productName: "MacBook Air M2",
        
        rating: 5,
        imgUrl: "https://m.media-amazon.com/images/I/71f5Eu5lJSL.jpg",
        description: "Apple laptop with M2 chip and 13.6-inch Liquid Retina display.",
        
        isAvailable: true

    },
    {
        id: "P004",
        productName: "Sony WH-1000XM5",
        
        rating: 1,
        imgUrl: "https://m.media-amazon.com/images/I/61ULAZmt9NL.jpg",
        description: "Wireless headphones with premium noise cancellation.",
        
        isAvailable: true

    }
    
];

