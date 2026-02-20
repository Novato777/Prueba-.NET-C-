const API_URL = '/api';

export const getProducts = async (orden) => {
    const url = orden ? `${API_URL}/productos?orden=${orden}` : `${API_URL}/productos`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error fetching products');
    return response.json();
};

export const getProduct = async (id) => {
    const response = await fetch(`${API_URL}/productos/${id}`);
    if (!response.ok) throw new Error('Error fetching product');
    return response.json();
};

export const createProduct = async (product) => {
    const response = await fetch(`${API_URL}/productos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error('Error creating product');
    return response.json();
};

export const updateProduct = async (id, product) => {
    const response = await fetch(`${API_URL}/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error('Error updating product');
    return true;
};

export const deleteProduct = async (id) => {
    const response = await fetch(`${API_URL}/productos/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error deleting product');
    return true;
};

// Image Services

export const addImage = async (image) => {
    const response = await fetch(`${API_URL}/imagenesproductos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(image)
    });
    if (!response.ok) throw new Error('Error adding image');
    return response.json();
}

export const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_URL}/imagenesproductos/upload`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) throw new Error('Error uploading image');
    return response.json();
}

export const deleteImage = async (id) => {
    const response = await fetch(`${API_URL}/imagenesproductos/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error deleting image');
    return true;
}
