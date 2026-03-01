export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Notebook",
    price: 500,
    image: "note.jfif"
  },
  {
    id: 2,
    name: "Pen Pack",
    price: 300,
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd"
  },
  {
    id: 3,
    name: "School Bag",
    price: 2500,
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1"
  }
];