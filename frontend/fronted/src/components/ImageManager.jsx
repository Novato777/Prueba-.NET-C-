import { useState, useEffect, useRef } from 'react';
import { getProduct, addImage, deleteImage, uploadImage } from '../services/api';

function ImageManager({ product, onClose }) {
    const [images, setImages] = useState([]);

    // States for both methods
    const [newImageUrl, setNewImageUrl] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState(null);

    const fileInputRef = useRef(null);

    const fetchImages = async () => {
        try {
            setLoading(true);
            const productData = await getProduct(product.id);
            setImages(productData.imagenes || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (product) {
            fetchImages();
        }
    }, [product]);

    // Method 1: Add by URL
    const handleAddUrl = async (e) => {
        e.preventDefault();
        if (!newImageUrl) return;

        try {
            setUploading(true);
            await addImage({
                url: newImageUrl,
                productoId: product.id
            });
            setNewImageUrl('');
            fetchImages();
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
        }
    };

    // Method 2: Upload File
    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleUploadFile = async () => {
        if (!selectedFile) return;

        try {
            setUploading(true);
            setError(null);

            // 1. Upload file
            const uploadResult = await uploadImage(selectedFile);

            // Backend returns { url: "..." }
            const imageUrl = uploadResult.url || uploadResult;

            // 2. Link to product
            await addImage({
                url: imageUrl,
                productoId: product.id
            });

            setSelectedFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }

            fetchImages();
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
        }
    };

    const handleDeleteImage = async (imageId) => {
        if (window.confirm('¿Eliminar esta imagen?')) {
            try {
                await deleteImage(imageId);
                fetchImages();
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="image-manager-overlay">
            <div className="image-manager-modal">
                <div className="modal-header">
                    <h2>Imágenes de {product.nombre}</h2>
                    <button onClick={onClose} className="close-btn">&times;</button>
                </div>

                {error && <div className="error-message">{error}</div>}

                <div className="add-image-form">
                    {/* Option 1: Paste URL */}
                    <form onSubmit={handleAddUrl} style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Opción A: Pegar Enlace (Público)</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="url"
                                placeholder="https://ejemplo.com/imagen.jpg"
                                value={newImageUrl}
                                onChange={(e) => setNewImageUrl(e.target.value)}
                                style={{ flexGrow: 1 }}
                            />
                            <button type="submit" className="btn-secondary" disabled={!newImageUrl || uploading}>
                                Agregar URL
                            </button>
                        </div>
                    </form>

                    {/* Option 2: Upload File */}
                    <div>
                        <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Opción B: Subir Archivo</h3>
                        <div className="file-upload-wrapper">
                            <label htmlFor="file-upload" className="custom-file-upload">
                                {selectedFile ? 'Archivo Seleccionado' : 'Elegir del PC'}
                            </label>
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                ref={fileInputRef}
                            />
                            {selectedFile && <span className="file-name">{selectedFile.name}</span>}

                            <button
                                type="button"
                                onClick={handleUploadFile}
                                className="btn-primary"
                                disabled={!selectedFile || uploading}
                                style={{ marginLeft: 'auto' }}
                            >
                                {uploading ? 'Subiendo...' : 'Subir Archivo'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="images-grid">
                    {loading ? <p>Cargando...</p> : (
                        images.length === 0 ? <p style={{ color: 'var(--text-secondary)' }}>No hay imágenes para este producto.</p> :
                            images.map(img => (
                                <div key={img.id} className="image-card">
                                    <img src={img.url} alt="Producto" />
                                    <button onClick={() => handleDeleteImage(img.id)} className="btn-danger">ELIMINAR</button>
                                </div>
                            ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default ImageManager;
