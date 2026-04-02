import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./index.css";

function ViewInvoice() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {
    const res = await axios.get(`http://localhost:5000/invoices/${id}`);
    setInvoice(res.data);
  };

  const printPDF = () => {
    window.print();
  };

  if (!invoice) return <p>Loading...</p>;

  return (
    <div className="invoice-page">
      <div style={styles.container}>
        <div style={styles.card}>
          
          <h2>Invoice</h2>
          <h3>#{invoice._id.slice(-5)}</h3>

          <p>
            Date: {new Date(invoice.date).toISOString().split("T")[0]}
          </p>

          <div className="no-print" style={styles.actions}>
            <button
              onClick={() => navigate("/invoice")}
              style={styles.btn}
            >
              Back to Invoices
            </button>

            <button onClick={printPDF} style={styles.btn}>
              Print PDF
            </button>
          </div>

          <hr />

          <h3>Bill To</h3>
          <p style={{ fontWeight: "bold" }}>
            {invoice.customer?.name}
          </p>

          <p>Discount: {invoice.discount}%</p>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Item</th>
                <th style={styles.th}>Qty</th>
                <th style={styles.th}>Price</th>
                <th style={styles.th}>Line Total</th>
              </tr>
            </thead>

            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index}>
                  <td style={styles.td}>
                    {item.item?.name || "Item"}
                  </td>
                  <td style={styles.td}>{item.quantity}</td>
                  <td style={styles.td}>
                    ${item.price.toFixed(2)}
                  </td>
                  <td style={styles.td}>
                    ${item.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={styles.totals}>
            <p>Subtotal: ${invoice.subtotal}</p>
            <p>Discount: {invoice.discount}%</p>
            <h3>Total: ${invoice.total}</h3>
          </div>

        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "20px",
  },
  card: {
    width: "800px",
    backgroundColor: "#f3f4f6",
    padding: "20px",
    borderRadius: "10px",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0",
  },
  btn: {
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
    marginTop: "15px",
  },
  th: {
    textAlign: "left",
    borderBottom: "1px solid #ccc",
    paddingBottom: "8px",
  },
  td: {
    padding: "8px 0",
  },
  totals: {
    marginTop: "20px",
  },
};

export default ViewInvoice;
