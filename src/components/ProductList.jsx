import React, { useEffect, useState } from 'react'

export default function ProductList({ category }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => console.log('Error al cargar productos'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="loading">Cargando adorables criaturas...</p>

  // Filtrar productos por categoría
  const filteredProducts = category === 'todos' 
    ? products 
    : products.filter(p => p.category === category)

  if (filteredProducts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <p style={{ fontSize: '3rem' }}>😢</p>
        <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>
          No hay productos en esta categoría
        </p>
      </div>
    )
  }

  return (
    <ul className="product-list">
    {filteredProducts.map(p => (
      <li key={p.id}>
        <img src={p.image} alt={p.name} className="product-image" />
        <h4>{p.name}</h4>
        <p className="price">${p.price}</p>
        <span className="category">{p.category}</span>
        <p className="stock">📦 Stock: {p.stock} unidades</p>
      </li>
    ))}
  </ul>
  )
}