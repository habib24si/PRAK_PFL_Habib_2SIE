import { Routes, Route } from "react-router-dom";
import Error400 from "./pages/Error400";
import Error401 from "./pages/Error401";
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";

// Temporary Dashboard component
function DashboardPage() {
    return <div className="p-8"><h1 className="text-3xl font-bold">Dashboard</h1></div>;
}

function OrdersPage() {
    return <div className="p-8"><h1 className="text-3xl font-bold">Orders</h1></div>;
}

function CustomersPage() {
    return <div className="p-8"><h1 className="text-3xl font-bold">Customers</h1></div>;
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/error-400" element={<Error400 />} />
            <Route path="/error-401" element={<Error401 />} />
            <Route path="/error-403" element={<Error403 />} />
            <Route path="*" element={<Error404 />} />
        </Routes>
    );
}
