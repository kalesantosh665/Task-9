import React, { useState } from 'react';

const ProductCard = ({ title, price, image }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    alert(`${title} added to cart!`);
  };

  return (
    <div
      style={{
        ...styles.card,
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        boxShadow: isHovered
          ? '0 8px 20px rgba(0,0,0,0.15)'
          : '0 4px 8px rgba(0,0,0,0.05)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={image} alt={title} style={styles.image} />
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.price}>Price: ₹{price}</p>
      <button style={styles.button} onClick={handleClick}>
        Add to Cart
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '16px',
    maxWidth: '220px',
    textAlign: 'center',
    margin: '10px',
    backgroundColor: '#fff',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
    marginBottom: '12px',
  },
  title: {
    fontSize: '18px',
    margin: '8px 0',
  },
  price: {
    fontSize: '16px',
    fontWeight: 'bold',
    margin: '4px 0 12px 0',
  },
  button: {
    padding: '10px 16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default ProductCard;


