import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Dashboard from "./Dashboard";
import Orders from "./Orders";
import Customers from "./Customers";
import NotFound from "./NotFound";

function App() {
  return (
    <div className="flex-1 p-4">
      <Header />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/customers" element={<Customers />} />

       
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;