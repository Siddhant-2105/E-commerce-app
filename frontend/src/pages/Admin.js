import { useState } from "react";
import axios from "axios";

function Admin() {
    const [product, setProduct] = useState({});

    const addProduct = async () => {
        await axios.post("http://localhost:3000/add-product", product);
        alert("Product Added");
    };

    return (
        <div>
            <input placeholder="Name" onChange={e => setProduct({ ...product, name: e.target.value })} />
            <input placeholder="Price" onChange={e => setProduct({ ...product, price: e.target.value })} />
            <button onClick={addProduct}>Add Product</button>
        </div>
    );
}

export default Admin;