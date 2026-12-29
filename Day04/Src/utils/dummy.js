const products = [
    {
        cloth: "T-Shirt",
        name: "Men Printed Cotton T-Shirt",
        price: 599,
        offer: "40% OFF",
        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        cloth: "Shirt",
        name: "Men Casual Slim Fit Shirt",
        price: 999,
        offer: "50% OFF",
        img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        cloth: "Jeans",
        name: "Men Blue Slim Fit Jeans",
        price: 1499,
        offer: "35% OFF",
        img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    },
    {
        cloth: "Hoodie",
        name: "Men Printed Casual Hoodie",
        price: 1299,
        offer: "45% OFF",
        img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        cloth: "Jacket",
        name: "Men Casual Denim Jacket",
        price: 1999,
        offer: "30% OFF",
        img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500"
    },
    {
        cloth: "Sweatshirt",
        name: "Men Solid Cotton Sweatshirt",
        price: 1199,
        offer: "55% OFF",
        img: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=500"
    },
    {
        cloth: "Kurta",
        name: "Men Traditional Cotton Kurta",
        price: 899,
        offer: "40% OFF",
        img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500"
    },
    {
        cloth: "Blazer",
        name: "Men Formal Slim Fit Blazer",
        price: 2999,
        offer: "60% OFF",
        img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500"
    },
    {
        cloth: "Trousers",
        name: "Men Formal Slim Fit Trousers",
        price: 1299,
        offer: "35% OFF",
        img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
    },
    {
        cloth: "Shorts",
        name: "Men Casual Cotton Shorts",
        price: 699,
        offer: "50% OFF",
        img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500"
    },
    {
        cloth: "Dress",
        name: "Women Floral Summer Dress",
        price: 1599,
        offer: "45% OFF",
        img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
    },
    {
        cloth: "Saree",
        name: "Women Traditional Designer Saree",
        price: 2499,
        offer: "30% OFF",
        img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
    },
    {
        cloth: "Top",
        name: "Women Casual Printed Top",
        price: 799,
        offer: "40% OFF",
        img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500"
    },
    {
        cloth: "Skirt",
        name: "Women High Waist Casual Skirt",
        price: 1099,
        offer: "55% OFF",
        img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500"
    },
    {
        cloth: "Leggings",
        name: "Women Stretchable Cotton Leggings",
        price: 499,
        offer: "50% OFF",
        img: "https://images.unsplash.com/photo-1506629905607-d9e6a3e5c4c4?w=500"
    },
    {
        cloth: "Sweater",
        name: "Women Winter Woolen Sweater",
        price: 1399,
        offer: "35% OFF",
        img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500"
    },
    {
        cloth: "Jumpsuit",
        name: "Women Casual Party Jumpsuit",
        price: 1899,
        offer: "60% OFF",
        img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500"
    },
    {
        cloth: "Palazzo",
        name: "Women Printed Palazzo Pants",
        price: 999,
        offer: "45% OFF",
        img: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=500"
    },
    {
        cloth: "Co-ord Set",
        name: "Women Stylish Co-ord Set",
        price: 2199,
        offer: "40% OFF",
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
    },
    {
        cloth: "Ethnic Wear",
        name: "Women Festive Ethnic Wear",
        price: 2799,
        offer: "50% OFF",
        img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
    }
];

export default products ;
//We can't write export default const products if its const , we have to write in end for const , for others we can write in the same line
//In 1 file only 1 export default can be present
//If there is a function greet then to export it we have to write the function as : 
//export function greet () {content inside it ......}
//Now to import normal exports other then default exportrs we have to import them as :
//import {greet,meet} from "./utils/dummy"
//for only export we have to use {}
//We can also rename the function : 
//import {greet as goa , meet as mot} from "" ;
//import Header as head fom ""