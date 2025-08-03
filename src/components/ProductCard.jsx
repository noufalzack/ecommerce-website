function ProductCard({ product }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: 10,
      width: 200,
      borderRadius: 5,
      textAlign: 'center'
    }}>
      <img src={product.image} alt={product.title}
        style={{ width: '100%', height: 150, objectFit: 'contain' }} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
    </div>
  );
}

export default ProductCard;
