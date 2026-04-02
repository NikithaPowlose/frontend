import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Invoice(){
    const [invoices,setInvoices] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchInvoices();
    }, []);

    const fetchInvoices = async () => {
        try {
            const res = await axios.get("http://localhost:5000/invoices");
            setInvoices(res.data);
        } catch (error) {
            console.error("Error fetching invoices:", error);
        }
    };
     return (
        <div style={styles.container}>
            <div style={styles.card}>
                
                <div style={styles.header}>
                    <h2 style={styles.title}>Invoices</h2>

                    <button
                        style={styles.button}
                        onClick={() => navigate("/invoice/create")}
                    >
                        New Invoice
                    </button>
                </div>

                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Invoice #</th>
                            <th style={styles.th}>Customer</th>
                            <th style={styles.th}>Date</th>
                            <th style={styles.th}>Discount</th>
                            <th style={styles.th}>Total</th>
                            <th style={styles.th}>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {invoices.map((inv, index) => (
                            <tr key={inv._id}>
                                <td style={styles.td}>#{index + 1}</td>
                                <td style={styles.td}>{inv.customer?.name}</td>
                                <td style={styles.td}>
                                    {new Date(inv.date).toISOString().split("T")[0]}
                                </td>
                                <td style={styles.td}>{inv.discount}%</td>
                                <td style={styles.td}>${inv.total}</td>
                                <td style={styles.td}>
                                    <button onClick={() => navigate(`/invoice/${inv._id}`)}>
                                        View</button>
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
        paddingTop: "20px",
        backgroundColor: "#ffffff",
    },
    card: {
        backgroundColor: "#f3f4f6",
        padding: "12px",
        borderRadius: "10px",
        width: "800px",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "10px",
    },
    title: {
        margin: 0,
        color: "#000",
    },
    button: {
        backgroundColor: "#000",
        color: "#fff",
        padding: "8px 12px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
    },
    th: {
        textAlign: "left",
        borderBottom: "1px solid #ccc",
        paddingBottom: "6px",
        color: "#000",
    },
    td: {
        padding: "8px 0",
        color: "#000",
    },
    viewBtn: {
        padding: "5px 10px",
        backgroundColor: "#000",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
    },
};

export default Invoice;

