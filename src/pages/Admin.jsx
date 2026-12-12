import { useState } from "react";
import useProducts from "../hooks/useProducts";

function Admin() {
    const [formData, setFormData] = useState({
        name:"",
        description: "",
        price: "",
        image: "",
    });
    const { products, setProducts } = useProducts();
    const [editingId, setEditingId] = useState(null);
    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
        });
        setEditingId(product.id);
    };
    const handleDelete = (id) => {
        fetch(`http://localhost:3001/products/${id}`, {
            method: "DELETE",
        })
        .then(() => {
            setProducts((currentProducts) => 
            currentProducts.filter((product) => product.id !== id)
        );
            alert("product deleted successfully!");
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        fetch(
            editingId
            ? `http://localhost:3001/products/${editingId}` 
            : "http://localhost:3001/products",
        {
            method: editingId ? "PATCH" : "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...formData,
                price: Number(formData.price),
            }),
        })
        .then((response) => response.json())
        .then((data) => {
            setProducts((currentproducts) =>
            editingId
        ? currentproducts.map((product) => 
        product.id === editingId ? data : product)
    : [...currentproducts, data]
);
alert(editingId ? "product updated successfully!" :"product added successfully!");
setEditingId(null);
            setFormData({
                name: "",
                description: "",
                price: "",
                image: "",
            });
        });
    };
    return (
        <section>
            <h2>Admin Portal</h2>
            <p>Manage your coffee products here.</p>

            <form className="admin-form" onSubmit={handleSubmit}>
                <label>
                    Product Name
                    <input 
                    type="text"
                    placeholder="Enter product name" 
                    value={formData.name}
                    onChange={(e) => 
                        setFormData({ ...formData, name: e.target.value })
                    } 
                    />
                </label>

                <label>
                    Description
                    <textarea 
                    placeholder="Enter product description" 
                    value={formData.description}
                    onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                    }
                    />            
                </label>

                <label>
                    Price (Ksh)
                    <input 
                    type="number" 
                    placeholder="Enter price" 
                    value={formData.price}
                    onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                    }
                    />
                </label>

                <label>
                    Image URL
                    <input 
                    type="text" 
                    placeholder="Enter image URL" 
                    value={formData.image}
                    onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                    }
                    />
                </label>

                <button type="submit">
                    {editingId ? "Update Product" : "Add Product"}
                    </button>
            </form>

            <h3>Managee Products</h3>
            {products.map((product) => (
                <div className="coffee-card" key={product.id}>
                    <h4>{product.name}</h4>
                    <p>{product.description}</p>
                    <p>Ksh {product.price}</p>

                    <button onClick={() => handleEdit(product)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(product.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </section>
    );
}

export default Admin;