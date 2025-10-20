import React, { useState } from 'react'
import Header from './components/Header'
import Menu from './components/Menu'
import Footer from './components/Footer'
import ProductList from './components/ProductList'

export default function App() {
  const [activeCategory, setActiveCategory] = useState('todos')

  return (
    <div className="app-root">
      <Header />
      <div className="layout">
        <Menu />
        <main className="content">
          <h2>🐣 Tienda de Pollitos y Pingüinos 🐧</h2>
          
          <div className="category-tabs">
            <button 
              className={`tab-btn ${activeCategory === 'todos' ? 'active' : ''}`}
              onClick={() => setActiveCategory('todos')}
            >
              ✨ Todos
            </button>
            <button 
              className={`tab-btn ${activeCategory === 'pollito' ? 'active' : ''}`}
              onClick={() => setActiveCategory('pollito')}
            >
              🐣 Pollitos
            </button>
            <button 
              className={`tab-btn ${activeCategory === 'pinguino' ? 'active' : ''}`}
              onClick={() => setActiveCategory('pinguino')}
            >
              🐧 Pingüinos
            </button>
          </div>

          <ProductList category={activeCategory} />
        </main>
      </div>
      <Footer />
    </div>
  )
}