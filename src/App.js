import React from 'react';
import ProductCard from './components/ProductCard';

const products = [
  {
    title: "Wireless Headphones",
    price: 2999,
    image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/3acd8a1e-c7d6-43e5-8646-a5108573ddce._CR0,0,1200,628_FMavif_SX810_PQ50_.jpg"
  },
  {
    title: "Smart Watch",
    price: 4999,
    image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/930914ca-ae11-4207-a06d-df92210d9e8e._CR0,0,1200,628_FMavif_SX810_PQ50_.png"
  },
  {
    title: "Bluetooth Speaker",
    price: 1599,
    image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/6446c137-6da7-4cab-b501-aa815398f98d._CR0,0,1200,628_FMavif_SX810_PQ50_.jpeg"
  },
  {
    title: "Gaming Mouse",
    price: 799,
    image: "https://m.media-amazon.com/images/I/51x7IElGq+L._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    title: "USB-C Charging Cable",
    price: 299,
    image: "https://m.media-amazon.com/images/I/81MzRRozk0L._AC_UY327_FMwebp_QL65_.jpg"
  },
];

function App() {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '20px',
      padding: '20px'
    }}>
      {products.map((product, index) => (
        <ProductCard
          key={index}
          title={product.title}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
}

export default App;
