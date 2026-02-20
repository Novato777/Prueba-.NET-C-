import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../services/api';



function ProductList({ onEdit, onManageImages, onAdd }) {
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortOrder, setSortOrder] = useState('');

    const fetchData = async () => {
        try {   
            setLoading(true);
            const data = await getProducts(sortOrder);
            setProducts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [sortOrder]);

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            try {
                await deleteProduct(id);
                fetchData(); // Refresh list
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const getProductImage = (product) => {
        if (product.imagenes && product.imagenes.length > 0) {
            return product.imagenes[0].url;
        }
        return 'https://placehold.co/150x150?text=No+Image';
    }

    if (loading) return <div>Cargando productos...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="product-list-container">
            <div className="header-actions">
                <h2>Lista de Productos</h2>
                <div className="controls">

                    <select onChange={(e) => setSortOrder(e.target.value)} value={sortOrder}>
                        <option value="">Orden Predeterminado</option>
                        <option value="precio_desc">Mayor Precio</option>
                        <option value="precio_asc">Menor Precio</option>
                    </select>
                    <button className="btn-primary" onClick={onAdd}>Agregar Producto</button>
                </div>
            </div>

            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image-container">
                            <img src={getProductImage(product)} alt={product.nombre} className="product-thumb" />
                        </div>
                        <h3>{product.nombre}</h3>
                        <p className="price">${product.precio}</p>
                        <p className="description">{product.descripcion}</p>
                        <div className="card-actions">
                            <button className="btn-secondary" onClick={() => onEdit(product)}>Editar</button>
                            <button className="btn-secondary" onClick={() => onManageImages(product)}>Imágenes</button>
                            <button className="btn-danger" onClick={() => handleDelete(product.id)}>Eliminar</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
