import { useState, useEffect } from 'react';
import { createProduct, updateProduct } from '../services/api';

function ProductForm({ product, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: 0,
        estado: 'activo'
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (product) {
            setFormData({
                nombre: product.nombre,
                descripcion: product.descripcion,
                precio: product.precio,
                estado: product.estado ? 'activo' : 'inactivo'
            });
        }
    }, [product]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.nombre || !formData.descripcion) {
            setError('Nombre y descripción son obligatorios.');
            return;
        }
        if (Number(formData.precio) <= 0) {
            setError('El precio debe ser mayor a 0.');
            return;
        }

        const productData = {
            id: product ? Number(product.id) : 0,
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            precio: Number(formData.precio),
            estado: formData.estado === 'activo',
            fechaCreacion: product ? product.fechaCreacion : new Date().toISOString(),
            imagenes: [] // Ensure we send empty images array or existing if needed, but backend doesn't require it.
        };

        try {
            if (product) {
                await updateProduct(product.id, productData);
            } else {
                await createProduct(productData);
            }
            onSave();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="form-container">
            <h2>{product ? 'Editar Producto' : 'Nuevo Producto'}</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Precio:</label>
                    <input
                        type="number"
                        name="precio"
                        step="0.01"
                        value={formData.precio}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Estado:</label>
                    <select name="estado" value={formData.estado} onChange={handleChange}>
                        <option value="activo">Activo</option>
                        <option value="inactivo">Inactivo</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Descripción:</label>
                    <textarea
                        name="descripcion"
                        value={formData.descripcion}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn-primary">Guardar</button>
                    <button type="button" onClick={onCancel} className="btn-secondary">Cancelar</button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;
