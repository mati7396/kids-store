import ProductCard from "./ProductCard";
import bhoddiesImg from '../assets/Bhoddies.jpg'
const products = [
  {
    id: 1,
    name: "Denim Jacket",
    price: 4200,
    image: "Bhoddies.jpg",
  },
  {
    id: 2,
    name: "Rainbow Tee",
    price: 2200,
    image: "https://i.imgur.com/Vg7F9XU.png",
  },
  {
    id: 3,
    name: "Sneakers",
    price: 3800,
    image: "https://i.imgur.com/jW6X7hX.png",
  },
  {
    id: 4,
    name: "Beanie",
    price: 1800,
    image: "https://i.imgur.com/wX7nY7Z.png",
  },
];

export default function Products() {
  return (
    <section style={{ padding: "30px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
        Picked Just for You
      </h2>

      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>
        {products.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
}