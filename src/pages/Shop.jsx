import {useState } from "react";
import useProducts from "../hooks/useProducts";

function Shop() {
    const { products } = useProducts();
    const [searchTerm, setSearchTerm] = useState("");
    const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
);
    return (
        <section>
            <h2>Our Coffee Collection</h2>
            <p>Explore Our freshly brewed favourites.</p>

            <input
                type="text"
                placeholder="search coffee..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />

            <div className="menu-items">
               {filteredProducts.map((product) => (
                <div className="coffee-card" key={product.id}>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p>Ksh {product.price}</p>
                </div>
               ))}
            </div>
        </section>
    );
}

export default Shop;