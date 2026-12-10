
import { useState, useEffect } from 'react';
import './App.css';

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

import { ProductListing } from './component/productListing';
import { ProductDetails } from './component/productDetail';
import { Cart } from './component/cart';

function App() {
    const [categories, setCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/categories')
            .then(response => response.json())
            .then(data => setCategories(data))
            .catch(error => console.log(error));
    }, []);

    return (
        <BrowserRouter>
            <header>
                <h1>E-Commerce</h1>
                <Link to="/cart">
                    Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})
                </Link>
            </header>

            <nav>
                <Link to="/">All Products</Link>

                {categories.map(category => (
                    <Link key={category} to={`/categories/${category}`}>
                        {category}
                    </Link>
                ))}
            </nav>

            <Routes>
                <Route
                    path="/"
                    element={
                        <ProductListing
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                <Route
                    path="/categories/:category"
                    element={
                        <ProductListing
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                <Route
                    path="/product/:id"
                    element={
                        <ProductDetails
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
