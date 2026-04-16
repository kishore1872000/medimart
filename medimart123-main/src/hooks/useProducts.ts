import { useState, useEffect } from 'react';
import { Product } from '../types';
import { ref, get } from 'firebase/database';
import { rtdb } from '../firebase';

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const dbRef = ref(rtdb, 'meals');
                const snapshot = await get(dbRef);

                if (!snapshot.exists()) {
                    throw new Error('Failed to fetch products or no data exist');
                }

                const data = snapshot.val();
                const dataArray = Array.isArray(data) ? data : Object.values(data);

                // Map backend data to Product interface
                const mappedProducts: Product[] = dataArray.filter(Boolean).map((item: any) => ({
                    id: parseInt(item.id.replace('m', '')), // Convert 'm1' to 1
                    name: item.name,
                    manufacturer: item.manufacturer || "MediMart Labs",
                    price: parseFloat(item.price),
                    discount: item.discount || 0,
                    image: item.image.startsWith('http') ? item.image : `http://localhost:5000/${item.image}`,
                    category: item.category || "Tablets",
                    rating: item.rating || 4.5,
                    availability: item.availability !== undefined ? item.availability : true,
                    popularity: item.popularity || 80
                }));

                setProducts(mappedProducts);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return { products, loading, error };
};
