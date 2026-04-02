import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import AddItem from "./AddItem";
import AddCustomer from "./AddCustomer";
import Invoice from "./Invoice";
import CreateInvoice from "./CreateInvoice";
import ViewInvoice from "./ViewInvoice"; 

function App() {
  return (
    <Router>
      <div>
           <nav style={styles.navbar}>
           <Link to="/" style={styles.logoLink}>
            <h2 style={styles.logo}>Billy</h2>
          </Link>

          <div>
            <Link style={styles.link} to="/items">Items</Link>
            <Link style={styles.link} to="/customer">Customers</Link>
            <Link style={styles.link} to="/invoice">Invoices</Link>
          </div>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<AddItem />} />
          <Route path="/customer" element={<AddCustomer />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/invoice/create" element={<CreateInvoice />} />
          <Route path="/invoice/:id" element={<ViewInvoice />} />

        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #ddd",
  },
  logo: {
    margin: 0,
    color: "#3730a3", 
    cursor: "pointer",
  },
  logoLink: {
    textDecoration: "none",
  },
  link: {
    marginLeft: "20px",
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
  },
};

export default App;
