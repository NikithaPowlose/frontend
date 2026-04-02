import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateInvoice() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [itemsList, setItemsList] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [discount, setDiscount] = useState(0);
  const [date, setDate] = useState(""); 

  const [rows, setRows] = useState([
    { itemId: "", price: 0, quantity: 1, total: 0 },
  ]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const c = await axios.get("http://localhost:5000/customers");
    const i = await axios.get("http://localhost:5000/items");

    setCustomers(c.data);
    setItemsList(i.data);
  };

  const handleCustomer = (id) => {
    setSelectedCustomer(id);
    const cust = customers.find((c) => c._id === id);
    setDiscount(cust?.discount || 0);
  };

  const handleItem = (index, id) => {
    const item = itemsList.find((i) => i._id === id);

    const updated = [...rows];
    updated[index].itemId = id;
    updated[index].price = item?.price || 0;
    updated[index].total =
      updated[index].price * updated[index].quantity;

    setRows(updated);
  };

  const handleQty = (index, qty) => {
    const updated = [...rows];
    updated[index].quantity = qty;
    updated[index].total = updated[index].price * qty;

    setRows(updated);
  };

  const addRow = () => {
    setRows([...rows, { itemId: "", price: 0, quantity: 1, total: 0 }]);
  };

  const removeRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const subtotal = rows.reduce((sum, r) => sum + r.total, 0);
  const discountAmount = (subtotal * discount) / 100;
  const finalTotal = subtotal - discountAmount;

  const saveInvoice = async () => {
    await axios.post("http://localhost:5000/invoices/create", {
      customerId: selectedCustomer,
      items: rows.map((r) => ({
        itemId: r.itemId,
        quantity: r.quantity,
      })),
      date, 
    });

    navigate("/invoice");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>New Invoice</h2>

        <select
          onChange={(e) => handleCustomer(e.target.value)}
          style={styles.select}
        >
          <option>Select Customer</option>
          {customers.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.select}
        />

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td>
                  <select
                    onChange={(e) =>
                      handleItem(index, e.target.value)
                    }
                    style={styles.input}
                  >
                    <option>Select</option>
                    {itemsList.map((i) => (
                      <option key={i._id} value={i._id}>
                        {i.name}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <input
                    type="number"
                    value={row.quantity}
                    onChange={(e) =>
                      handleQty(index, e.target.value)
                    }
                    style={styles.input}
                  />
                </td>

                <td>₹{row.price}</td>
                <td>₹{row.total}</td>

                <td>
                  {rows.length > 1 && (
                    <span
                      onClick={() => removeRow(index)}
                      style={styles.delete}
                    >
                      ✕
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button onClick={addRow} style={styles.addBtn}>
          + Add Item
        </button>

        <div style={styles.total}>
          <p>Subtotal: ₹{subtotal}</p>
          <p>Discount: {discount}%</p>
          <h3>Total: ₹{finalTotal}</h3>
        </div>

        <button onClick={saveInvoice} style={styles.saveBtn}>
          Save Invoice
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#fff",
    minHeight: "100vh",
    padding: "30px",
  },
  container: {
    maxWidth: "800px",
    margin: "auto",
  },
  heading: {
    marginBottom: "20px",
  },
  select: {
    padding: "8px",
    width: "250px",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  input: {
    padding: "6px",
    width: "85%",
  },
  delete: {
    cursor: "pointer",
    color: "red",
  },
  addBtn: {
    marginTop: "10px",
    padding: "6px 10px",
    background: "#000",
    color: "#fff",
    border: "none",
  },
  total: {
    marginTop: "20px",
    textAlign: "right",
  },
  saveBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "10px",
    background: "#000",
    color: "#fff",
    border: "none",
  },
};

export default CreateInvoice;
