import React from 'react';
import './carrito.css';

const Cart = ({ cart, setCart }) => {
	const increaseQuantity = (index) => {
		const newCart = [...cart];
		newCart[index].count += 1;
		setCart(newCart);
	};

	const decreaseQuantity = (index) => {
		const newCart = [...cart];
		if (newCart[index].count > 1) {
			newCart[index].count -= 1;
		} else {
			newCart.splice(index, 1);
		}
		setCart(newCart);
	};

	const removeFromCart = (index) => {
		const newCart = cart.filter((_, i) => i !== index);
		setCart(newCart);
	};

	const clearCart = () => {
		setCart([]);
	};

	const total = cart.reduce((acc, product) => acc + product.price * product.count, 0);

	return (
		<div className='cart-container'>
			<h2>Carrito de Compras</h2>
			{cart.length === 0 ? (
				<p>Tu carrito está vacío</p>
			) : (
				<>
					<ul>
						{cart.map((product, index) => (
							<li key={index} className='cart-item'>
								<img src={product.url} alt={product.name} className='cart-image' />
								<div className='cart-details'>
									<h3>{product.name}</h3>
									<p>${product.price.toFixed(2)}</p>
									<div className='cart-actions'>
										<button onClick={() => decreaseQuantity(index)}>-</button>
										<span>{product.count}</span>
										<button onClick={() => increaseQuantity(index)}>+</button>
									</div>
									<button className='remove-btn' onClick={() => removeFromCart(index)}>
										Eliminar
									</button>
								</div>
							</li>
						))}
					</ul>
					<h3>Total: ${total}</h3>
					<button className='clear-cart' onClick={clearCart}>
						Vaciar Carrito
					</button>
				</>
			)}
		</div>
	);
};

export default Cart;
