function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Welcome to Billy</h2>

        <p style={styles.text}>
          Billy Invoice App helps you manage items, add customers with discounts,
          and create invoices easily. Totals are calculated automatically and
          invoices can be printed as PDF.
        </p>

        <div style={styles.box}>
          <h3>How it works</h3>
          <p style={styles.text}>
            Start by adding items and customers. Then create invoices by selecting
            a customer and adding items. The system automatically calculates totals.
          </p>
        </div>

        <div style={styles.box}>
          <h3>Items</h3>
          <ul>
            <li>Item name appears on invoices</li>
            <li>Price is used for calculations</li>
          </ul>
        </div>

        <div style={styles.box}>
          <h3>Customers</h3>
          <ul>
            <li>Customer name for billing</li>
            <li>Discount applied automatically</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f3f4f6",
    minHeight: "90vh",
    padding: "40px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    maxWidth: "700px",
    width: "100%",
  },
  text: {
    color: "#555",
    lineHeight: "1.6",
  },
  box: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
  },
};

export default Home;
