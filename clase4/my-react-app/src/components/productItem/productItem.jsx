import React from 'react';
import './productItem.css';

const ProductItem = ({ product, addToCart }) => {
	return (
		<div className='product-card'>
			<img src={product.url} className='product-image'></img>
			<div className='product-details'>
				<h2 className='product-name'>{product.name}</h2>
				<p className='product-description'>{product.description}</p>
				<p className='product-price'>${product.price.toFixed(2)}</p>
				<button className='add-to-cart' onClick={() => addToCart(product)}>
					Add Ticket
				</button>
			</div>
		</div>
	);
};

export default ProductItem;
