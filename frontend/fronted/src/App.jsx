import { useState } from 'react'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import ImageManager from './components/ImageManager'
import './App.css'

function App() {
  const [view, setView] = useState('list'); // 'list', 'form', 'images'
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setView('form');
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setView('form');
  };

  const handleManageImages = (product) => {
    setSelectedProduct(product);
    setView('images');
  };

  const handleSave = () => {
    setView('list');
    setSelectedProduct(null);
  };

  const handleCancel = () => {
    setView('list');
    setSelectedProduct(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gestión de Productos</h1>
      </header>

      <main>
        {(view === 'list' || view === 'images') && (
          <ProductList
            onAdd={handleAddProduct}
            onEdit={handleEditProduct}
            onManageImages={handleManageImages}
          />
        )}

        {view === 'form' && (
          <ProductForm
            product={selectedProduct}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}

        {view === 'images' && selectedProduct && (
          <ImageManager
            product={selectedProduct}
            onClose={handleCancel}
          />
        )}
      </main>
    </div>
  )
}

export default App
