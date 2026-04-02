import { useState,useEffect } from "react";
import axios from "axios";

function AddCustomer() {
    const [name, setName] = useState("");
    const [discount, setDiscount] = useState("");
    const [customers,setCustomers] = useState([]);

    const addCustomer = async () => {
          if (!name || !discount) return;
          
        await axios.post("http://localhost:5000/customers/add", {
            name,
            discount,
        });
        alert("Customer added");
        setName("");
        setDiscount("");
        fetchCustomers();
    };
    const fetchCustomers = async () => {
        const res = await axios.get("http://localhost:5000/customers");
        setCustomers(res.data);
    };
    useEffect(() => {
        fetchCustomers();
    }, []);
  
    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Customers</h2>

                <div style={styles.form}>
                    <label>Customer Name</label>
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

                    <label>Discount (%)</label>
                    <input
                        type="number"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        style={styles.input}
                        required
                    />

                    <button onClick={addCustomer} style={styles.button}>
                        Add Customer
                    </button>
                </div>

                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Name</th>
                            <th style={{ ...styles.th, textAlign: "right" }}>Discount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((c, index) => (
                            <tr key={index}>
                                <td style={{ ...styles.td, textAlign: "left" }}>
                                    {c.name}
                                </td>
                                <td style={{ ...styles.td, textAlign: "right" }}>
                                    {c.discount}%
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
export default AddCustomer;