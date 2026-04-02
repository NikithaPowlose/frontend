import { useState,useEffect } from "react";
import axios from "axios";

function AddItem() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [items, setItems] = useState([]);

    const fetchItems = async () => {
        try {
            const res = await axios.get("http://localhost:5000/items");
            setItems(res.data);
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    const addItem = async () => {
        if (!name || !price) {
            alert("Please enter item name and price");
            return;
        } try {
        await axios.post("http://localhost:5000/items/add", {
            name,
            price,
        });
        alert("Item added");
        setName("");
        setPrice("");
        fetchItems();
    } catch (error) {
        console.error("Error adding item:", error);
    }
    };
    useEffect(() =>{
        fetchItems();
    },[]);
return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Items</h2>

                <div style={styles.form}>
                    <label>Item Name</label>
                    <input
                        value={name}
                        onChange={(e) => {
                            const value = e.target.value;
                            if(/^[a-zA-Z\s]*$/.test(value)) {
                            setName(value);
                            
                            }
                        }}
                        style={styles.input}
                        required
                    />

                    <label>Price</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        style={styles.input}
                        required
                    />

                    <button onClick={addItem} style={styles.button}>
                        Add Item
                    </button>
                </div>

                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Item</th>
                            <th style={{ ...styles.th, textAlign: "right" }}>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <tr key={index}>
                                <td style={{ ...styles.td, textAlign: "left" }}>
                                    {item.name}
                                </td>
                                <td style={{ ...styles.td, textAlign: "right" }}>
                                    ${item.price}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "20px",
        backgroundColor: "#ffffff",
    },
     card: {
        backgroundColor: "#f3f4f6",
        padding: "12px 16px",
        borderRadius: "10px",
        width: "750px",
    },
    title: {
        marginBottom: "10px",
        color: "#000",
        textAlign: "center",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        marginBottom: "10px",
    },
    input: {
        padding: "6px",
        borderRadius: "5px",
        border: "1px solid #ccc",
    },
    button: {
        padding: "8px",
        backgroundColor: "#000",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "5px",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "8px",
    },
    th: {
        textAlign: "left",
        borderBottom: "1px solid #ccc",
        paddingBottom: "6px",
        color: "#000",
    },
    td: {
        padding: "6px 0",
        color: "#000",
    },
};

export default AddItem;