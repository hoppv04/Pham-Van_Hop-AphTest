import thumb1 from "../../public/images/website/product-list_1.png"
import thumb2 from "../../public/images/website/product-list_2.png"
import thumb3 from "../../public/images/website/product-list_3.png"

export const products = [
    { id: 1, thumb: thumb1, prodName: "Wireless Headphones", slug: "wireless-headphones", sku: "SKU-1001" },
    { id: 2, thumb: thumb2, prodName: "Gaming Mouse", slug: "gaming-mouse", sku: "SKU-1002" },
    { id: 3, thumb: thumb3, prodName: "Mechanical Keyboard", slug: "mechanical-keyboard", sku: "SKU-1003" },
    { id: 4, thumb: thumb1, prodName: "4K Monitor", slug: "4k-monitor", sku: "SKU-1004" },
    { id: 5, thumb: thumb2, prodName: "Smartphone Stand", slug: "smartphone-stand", sku: "SKU-1005" },
    { id: 6, thumb: thumb3, prodName: "USB-C Hub", slug: "usb-c-hub", sku: "SKU-1006" },
    { id: 7, thumb: thumb1, prodName: "Bluetooth Speaker", slug: "bluetooth-speaker", sku: "SKU-1007" },
    { id: 8, thumb: thumb2, prodName: "Portable SSD", slug: "portable-ssd", sku: "SKU-1008" },
    { id: 9, thumb: thumb3, prodName: "Smartwatch", slug: "smartwatch", sku: "SKU-1009" },
    { id: 10, thumb: thumb1, prodName: "Wireless Charger", slug: "wireless-charger", sku: "SKU-1010" },
    { id: 11, thumb: thumb2, prodName: "Laptop Stand", slug: "laptop-stand", sku: "SKU-1011" },
    { id: 12, thumb: thumb3, prodName: "Noise Cancelling Earbuds", slug: "noise-cancelling-earbuds", sku: "SKU-1012" },
];

export const productDetail =  {
    id: 1,
    thumb: thumb1,
    prodName: "Wireless Headphones",
    shortDesc: "High-quality wireless headphones with noise cancellation.",
    description: "Experience premium sound with our Wireless Headphones. Designed for comfort and long listening sessions, with advanced noise cancellation and up to 30 hours of battery life.",
    specification: "Bluetooth 5.0, 30h battery, Noise Cancelling, USB-C charging",
    sku: "SKU-1001",
    dataSheet: "datasheet.pdf",
    media: [thumb1, thumb2, thumb3]
};

export const mockRelatedProducts = [
    { id: 1, thumb: thumb1, prodName: "Wireless Headphones", slug: "wireless-headphones", sku: "SKU-1001" },
    { id: 2, thumb: thumb2, prodName: "Gaming Mouse", slug: "gaming-mouse", sku: "SKU-1002" },
    { id: 3, thumb: thumb3, prodName: "Mechanical Keyboard", slug: "mechanical-keyboard", sku: "SKU-1003" },
    { id: 4, thumb: thumb1, prodName: "4K Monitor", slug: "4k-monitor", sku: "SKU-1004" },
    { id: 5, thumb: thumb2, prodName: "Smartphone Stand", slug: "smartphone-stand", sku: "SKU-1005" },
    { id: 6, thumb: thumb3, prodName: "USB-C Hub", slug: "usb-c-hub", sku: "SKU-1006" },
    { id: 7, thumb: thumb1, prodName: "Bluetooth Speaker", slug: "bluetooth-speaker", sku: "SKU-1007" },
    { id: 8, thumb: thumb2, prodName: "Portable SSD", slug: "portable-ssd", sku: "SKU-1008" },
    { id: 9, thumb: thumb3, prodName: "Smartwatch", slug: "smartwatch", sku: "SKU-1009" },
    { id: 10, thumb: thumb1, prodName: "Wireless Charger", slug: "wireless-charger", sku: "SKU-1010" },
];
