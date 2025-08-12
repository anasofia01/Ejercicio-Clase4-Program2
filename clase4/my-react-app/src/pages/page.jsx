import React, { useEffect, useState } from 'react';
import ProductList from '../components/listProducts/listProducts';
import { products as initialProducts } from '../db/data';
import Cart from '../components/carrito/carrito';
import './page.css';

const ProductsPage = () => {
	const [products, setProducts] = useState([]);
	const [cart, setCart] = useState([]);
	useEffect(() => {
		setProducts(initialProducts);
	}, []);
	const addToCart = (product) => {
		setCart((preCart) => {
			const existingProducts = preCart.find((item) => item.name === product.name);
			if (existingProducts) {
				return preCart.map((item) => (item.name === product.name ? { ...item, count: item.count + 1 } : item));
			} else {
				return [...preCart, { ...product, count: 1 }];
			}
		});
	};
	return (
		<div className='products-page'>
			<ProductList products={products} addToCart={addToCart} />
			<Cart cart={cart} setCart={setCart} />
		</div>
	);
};

export default ProductsPage;
