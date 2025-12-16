import { Product, Testimonial, Category } from './types';

export const CATEGORIES: Category[] = ['All', 'Electronics', 'Home', 'Fashion', 'Lifestyle'];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Minimalist Analog Watch",
    price: 199.00,
    category: "Fashion",
    image: "https://picsum.photos/id/175/800/800",
    description: "A timeless piece for the modern individual. Crafted with precision mechanics and a genuine leather strap, this watch blends classic design with contemporary minimalism.",
    features: ["Genuine Leather Strap", "Water Resistant 50m", "Sapphire Crystal Glass", "2 Year Warranty"],
    rating: 4.8
  },
  {
    id: 2,
    name: "Noise-Cancelling Headphones",
    price: 349.00,
    category: "Electronics",
    image: "https://picsum.photos/id/1/800/800",
    description: "Immerse yourself in pure sound. Our latest noise-cancelling technology blocks out the world so you can focus on your music, work, or silence.",
    features: ["Active Noise Cancellation", "30-hour Battery Life", "Fast Charging", "Premium Comfort Earcups"],
    rating: 4.9
  },
  {
    id: 3,
    name: "Ceramic Coffee Set",
    price: 89.00,
    category: "Home",
    image: "https://picsum.photos/id/30/800/800",
    description: "Elevate your morning ritual. This hand-crafted ceramic set includes a pour-over dripper and a matching mug, designed for the perfect brew.",
    features: ["Handcrafted Ceramic", "Dishwasher Safe", "Heat Retaining", "Unique Glaze Finish"],
    rating: 4.7
  },
  {
    id: 4,
    name: "Vintage Film Camera",
    price: 599.00,
    category: "Electronics",
    image: "https://picsum.photos/id/250/800/800",
    description: "Capture moments with soul. This refurbished vintage camera offers the authentic film photography experience with reliable modern mechanics.",
    features: ["35mm Film Format", "Manual Focus", "f/1.8 Lens Included", "Classic Design"],
    rating: 4.6
  },
  {
    id: 5,
    name: "Organic Cotton Tote",
    price: 45.00,
    category: "Lifestyle",
    image: "https://picsum.photos/id/20/800/800",
    description: "Sustainable style for everyday use. Made from 100% organic cotton, this durable tote is perfect for groceries, books, or a day at the beach.",
    features: ["100% Organic Cotton", "Reinforced Handles", "Interior Pocket", "Eco-friendly Dye"],
    rating: 4.5
  },
  {
    id: 6,
    name: "Modern Desk Lamp",
    price: 129.00,
    category: "Home",
    image: "https://picsum.photos/id/35/800/800",
    description: "Illuminate your workspace with style. This sleek LED desk lamp features adjustable brightness and color temperature to suit any task.",
    features: ["Adjustable Brightness", "Touch Controls", "USB Charging Port", "Energy Efficient LED"],
    rating: 4.8
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Interior Designer",
    text: "Lumina Luxe has completely transformed my sourcing process. The quality of their home goods is unmatched, and the aesthetic fits my projects perfectly.",
    avatar: "https://picsum.photos/id/64/100/100"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Photographer",
    text: "I bought the vintage camera and was blown away by the condition. It's rare to find an online store that curates with such care and attention to detail.",
    avatar: "https://picsum.photos/id/91/100/100"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Fashion Editor",
    text: "Minimalist, chic, and sustainable. I love everything about this brand. The shopping experience is smooth and the delivery was incredibly fast.",
    avatar: "https://picsum.photos/id/65/100/100"
  }
];