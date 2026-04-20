import { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, NavLink } from "react-router-dom";
import { FaShoppingCart, FaTruck, FaBan, FaDollarSign, FaHeadphonesAlt, FaList, FaPlus, FaThLarge, FaTrashAlt, FaBell, FaSearch } from "react-icons/fa";
import { FcAreaChart } from "react-icons/fc";
import { SlSettings } from "react-icons/sl";
import PageHeader from "./components/PageHeader";
import Error400 from "./pages/Error400";
import Error401 from "./pages/Error401";
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import ordersDataJSON from "./data/ordersData.json";
import customersDataJSON from "./data/customersData.json";
import "./pertemuan-5/assets/tailwind.css";

// Header Component
function Header({ searchValue, onSearchChange }) {
    return (
        <div id="header-container">
            <div id="search-bar">
                <input
                    id="search-input"
                    type="text"
                    placeholder="Search Here..."
                    value={searchValue}
                    onChange={onSearchChange}
                    aria-label="Search dashboard cards and menus"
                />
                <FaSearch id="search-icon" />
            </div>
            <div id="icons-container">
                <div id="notification-icon">
                    <FaBell />
                    <span id="notification-badge">50</span>
                </div>
                <div id="chart-icon">
                    <FcAreaChart />
                </div>
                <div id="settings-icon">
                    <SlSettings />
                </div>
                <div id="profile-container">
                    <span id="profile-text">
                        Hello, <b>User</b>
                    </span>
                    <img
                        id="profile-avatar"
                        src="/img/gambar.jpg"
                        className="w-10 h-10 rounded-full"
                        alt="Profile avatar"
                    />
                </div>
            </div>
        </div>
    );
}

// Sidebar Components
function MenuIcon({ menuId }) {
    if (menuId === "dashboard") return <FaThLarge />;
    if (menuId === "orders") return <FaList />;
    if (menuId === "customers") return <FaHeadphonesAlt />;
    return <FaPlus />;
}

function SidebarMenuItem({ id, label, isActive, removable, onClick, onRemove }) {
    const path = id === "dashboard" ? "/" : `/${id}`;
    const menuClass = "flex cursor-pointer items-center rounded-xl p-4 space-x-2 text-gray-600 hover:text-green-600 hover:bg-green-100 hover:font-extrabold";
    
    return (
        <li>
            <div className="sidebar-menu-row" data-active={isActive ? "true" : "false"}>
                <NavLink
                    to={path}
                    id={id === "dashboard" ? "menu-1" : id === "orders" ? "menu-2" : id === "customers" ? "menu-3" : id}
                    className={({ isActive }) => 
                        isActive 
                            ? `${menuClass} sidebar-menu-button !bg-green-200 !text-green-700 !font-extrabold`
                            : `${menuClass} sidebar-menu-button`
                    }
                    onClick={() => onClick(id)}
                >
                    <MenuIcon menuId={id} />
                    <span>{label}</span>
                </NavLink>
                {removable ? (
                    <button
                        type="button"
                        className="sidebar-menu-delete-button"
                        aria-label={`Delete ${label}`}
                        onClick={() => onRemove(id)}
                    >
                        <FaTrashAlt />
                    </button>
                ) : null}
            </div>
        </li>
    );
}

function Sidebar({ activeSection, menuItems, onMenuClick, onAddMenu, onRemoveMenu }) {
    return (
        <div id="sidebar">
            <div id="sidebar-logo">
                <span id="logo-title">
                    warung makan <b id="logo-dot">.</b>
                </span>
                <span id="logo-subtitle">Modern Admin Dashboard</span>
            </div>
            <div id="sidebar-menu">
                <ul id="menu-list">
                    {menuItems.map((item) => (
                        <SidebarMenuItem
                            key={item.id}
                            id={item.id}
                            label={item.label}
                            isActive={activeSection === item.id}
                            removable={item.removable}
                            onClick={onMenuClick}
                            onRemove={onRemoveMenu}
                        />
                    ))}
                </ul>
            </div>
            <div id="sidebar-footer">
                <div id="footer-card">
                    <div id="footer-text">
                        <span>Please organize your menus through button below!</span>
                        <button id="add-menu-button" type="button" onClick={onAddMenu}>
                            <span>Add Menus</span>
                        </button>
                    </div>
                    <img id="footer-avatar" src="/img/gambar.jpg" alt="Footer avatar" />
                </div>
                <span id="footer-brand">Restaurant Admin Dashboard</span>
                <p id="footer-copyright">&copy; 2025 All Right Reserved</p>
            </div>
        </div>
    );
}

// Dashboard Component
function StatCard({ id, icon: Icon, value, label }) {
    return (
        <div
            id={
                id === "orders"
                    ? "dashboard-orders"
                    : id === "delivered"
                      ? "dashboard-delivered"
                      : id === "canceled"
                        ? "dashboard-canceled"
                        : "dashboard-revenue"
            }
        >
            <div
                id={
                    id === "orders"
                        ? "orders-icon"
                        : id === "delivered"
                          ? "delivered-icon"
                          : id === "canceled"
                            ? "canceled-icon"
                            : "revenue-icon"
                }
            >
                <Icon />
            </div>
            <div
                id={
                    id === "orders"
                        ? "orders-info"
                        : id === "delivered"
                          ? "delivered-info"
                          : id === "canceled"
                            ? "canceled-info"
                            : "revenue-info"
                }
            >
                <span
                    id={
                        id === "orders"
                            ? "orders-count"
                            : id === "delivered"
                              ? "delivered-count"
                              : id === "canceled"
                                ? "canceled-count"
                                : "revenue-amount"
                    }
                >
                    {value}
                </span>
                <span
                    id={
                        id === "orders"
                            ? "orders-text"
                            : id === "delivered"
                              ? "delivered-text"
                              : id === "canceled"
                                ? "canceled-text"
                                : "revenue-text"
                    }
                >
                    {label}
                </span>
            </div>
        </div>
    );
}

function Dashboard({
    activeSection,
    cards,
    orders,
    customers,
    onAddOrder,
    onAddCustomer,
    searchQuery,
    isEmpty,
    isOrdersEmpty,
    isCustomersEmpty,
    showOrderForm,
    showCustomerForm,
}) {
    const [orderForm, setOrderForm] = useState({
        customerName: "",
        status: "Pending",
        totalPrice: "",
        orderDate: "",
    });

    const [customerForm, setCustomerForm] = useState({
        customerName: "",
        email: "",
        phone: "",
        loyalty: "Bronze",
    });

    const iconMap = {
        cart: FaShoppingCart,
        truck: FaTruck,
        ban: FaBan,
        money: FaDollarSign,
    };

    function getOrderStatusClass(status) {
        if (status === "Completed") return "order-status delivered";
        if (status === "Pending") return "order-status preparing";
        return "order-status canceled";
    }

    function getTierClass(tier) {
        if (tier === "Gold") return "customer-tier gold";
        if (tier === "Silver") return "customer-tier silver";
        return "customer-tier bronze";
    }

    function handleSubmitOrder(event) {
        event.preventDefault();
        if (!orderForm.customerName.trim() || !orderForm.totalPrice.trim() || !orderForm.orderDate.trim()) return;
        onAddOrder(orderForm);
        setOrderForm({ customerName: "", status: "Pending", totalPrice: "", orderDate: "" });
    }

    function handleSubmitCustomer(event) {
        event.preventDefault();
        if (!customerForm.customerName.trim() || !customerForm.email.trim() || !customerForm.phone.trim()) return;
        onAddCustomer(customerForm);
        setCustomerForm({ customerName: "", email: "", phone: "", loyalty: "Bronze" });
    }

    if (activeSection === "orders") {
        return (
            <div id="dashboard-container">
                <div className="panel-card">
                    <div className="panel-title">Recent Orders</div>
                    {showOrderForm && (
                        <form className="quick-add-form" onSubmit={handleSubmitOrder} noValidate>
                            <input
                                type="text"
                                placeholder="Customer name"
                                value={orderForm.customerName}
                                onChange={(e) => setOrderForm((c) => ({ ...c, customerName: e.target.value }))}
                            />
                            <select value={orderForm.status} onChange={(e) => setOrderForm((c) => ({ ...c, status: e.target.value }))}>
                                <option value="Pending">Pending</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Total Price (e.g., Rp.250.000)"
                                value={orderForm.totalPrice}
                                onChange={(e) => setOrderForm((c) => ({ ...c, totalPrice: e.target.value }))}
                            />
                            <input
                                type="date"
                                placeholder="Order Date"
                                value={orderForm.orderDate}
                                onChange={(e) => setOrderForm((c) => ({ ...c, orderDate: e.target.value }))}
                            />
                            <button type="submit">Add Order</button>
                        </form>
                    )}
                    {isOrdersEmpty ? (
                        <div id="dashboard-empty-state">No orders found for <b>{searchQuery}</b></div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="panel-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer Name</th>
                                        <th>Status</th>
                                        <th>Total Price</th>
                                        <th>Order Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.orderId}>
                                            <td>{order.orderId}</td>
                                            <td>{order.customerName}</td>
                                            <td>
                                                <span className={getOrderStatusClass(order.status)}>{order.status}</span>
                                            </td>
                                            <td>{order.totalPrice}</td>
                                            <td>{order.orderDate}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    if (activeSection === "customers") {
        return (
            <div id="dashboard-container">
                <div className="panel-card">
                    <div className="panel-title">Customers</div>
                    {showCustomerForm && (
                        <form className="quick-add-form" onSubmit={handleSubmitCustomer} noValidate>
                            <input
                                type="text"
                                placeholder="Customer name"
                                value={customerForm.customerName}
                                onChange={(e) => setCustomerForm((c) => ({ ...c, customerName: e.target.value }))}
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={customerForm.email}
                                onChange={(e) => setCustomerForm((c) => ({ ...c, email: e.target.value }))}
                            />
                            <input
                                type="text"
                                placeholder="Phone"
                                value={customerForm.phone}
                                onChange={(e) => setCustomerForm((c) => ({ ...c, phone: e.target.value }))}
                            />
                            <select value={customerForm.loyalty} onChange={(e) => setCustomerForm((c) => ({ ...c, loyalty: e.target.value }))}>
                                <option value="Bronze">Bronze</option>
                                <option value="Silver">Silver</option>
                                <option value="Gold">Gold</option>
                            </select>
                            <button type="submit">Add Customer</button>
                        </form>
                    )}
                    {isCustomersEmpty ? (
                        <div id="dashboard-empty-state">No customers found for <b>{searchQuery}</b></div>
                    ) : (
                        <div className="customers-grid">
                            {customers.map((customer) => (
                                <article key={customer.customerId} className="customer-card">
                                    <div className="customer-head">
                                        <div>
                                            <p className="customer-name">{customer.customerName}</p>
                                            <p className="customer-email">{customer.email}</p>
                                        </div>
                                        <span className={getTierClass(customer.loyalty)}>{customer.loyalty}</span>
                                    </div>
                                    <div className="customer-meta">
                                        <span>{customer.customerId}</span>
                                        <span>{customer.phone}</span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div id="dashboard-container">
            <div id="dashboard-grid">
                {isEmpty ? (
                    <div id="dashboard-empty-state">No results found for <b>{searchQuery}</b></div>
                ) : (
                    cards.map((card) => (
                        <StatCard
                            key={card.id}
                            id={card.id}
                            icon={iconMap[card.icon]}
                            value={card.value}
                            label={card.label}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

// Data
const initialMenuItems = [
    { id: "dashboard", label: "Dashboard", removable: false },
    { id: "orders", label: "Orders", removable: false },
    { id: "customers", label: "Customers", removable: false },
    { id: "error-400", label: "Error 400", removable: false },
    { id: "error-401", label: "Error 401", removable: false },
    { id: "error-403", label: "Error 403", removable: false },
    { id: "error-404", label: "Error 404", removable: false },
];

function parseRupiah(value) {
    return Number(String(value).replace(/[^0-9]/g, "") || 0);
}

function formatRupiah(value) {
    return `Rp.${new Intl.NumberFormat("id-ID").format(value)}`;
}

function getNextOrderId(items) {
    const maxId = items.reduce((max, item) => {
        const num = Number(String(item.orderId).replace(/[^0-9]/g, ""));
        return num > max ? num : max;
    }, 0);
    return `ORD${String(maxId + 1).padStart(3, "0")}`;
}

function getNextCustomerId(items) {
    const maxId = items.reduce((max, item) => {
        const num = Number(String(item.customerId).replace(/[^0-9]/g, ""));
        return num > max ? num : max;
    }, 0);
    return `CUST${String(maxId + 1).padStart(3, "0")}`;
}

// Main App
function App() {
    const [activeSection, setActiveSection] = useState("dashboard");
    const [searchQuery, setSearchQuery] = useState("");
    const [menuItems, setMenuItems] = useState(initialMenuItems);
    const [ordersData, setOrdersData] = useState(ordersDataJSON);
    const [customersData, setCustomersData] = useState(customersDataJSON);
    const [showOrderForm, setShowOrderForm] = useState(false);
    const [showCustomerForm, setShowCustomerForm] = useState(false);

    const dashboardCards = useMemo(() => {
        const totalOrders = ordersData.length;
        const totalCompleted = ordersData.filter((i) => i.status === "Completed").length;
        const totalCancelled = ordersData.filter((i) => i.status === "Cancelled").length;
        const totalRevenue = ordersData.reduce(
            (t, i) => t + (i.status === "Cancelled" ? 0 : parseRupiah(i.totalPrice)),
            0
        );

        return [
            { id: "orders", icon: "cart", value: String(totalOrders), label: "Total Orders" },
            { id: "delivered", icon: "truck", value: String(totalCompleted), label: "Total Completed" },
            { id: "canceled", icon: "ban", value: String(totalCancelled), label: "Total Cancelled" },
            { id: "revenue", icon: "money", value: formatRupiah(totalRevenue), label: "Total Revenue" },
        ];
    }, [ordersData]);

    const filteredDashboardCards = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (activeSection !== "dashboard" || !q) return dashboardCards;
        return dashboardCards.filter((c) => c.label.toLowerCase().includes(q));
    }, [activeSection, dashboardCards, searchQuery]);

    const filteredOrders = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (activeSection !== "orders" || !q) return ordersData;
        return ordersData.filter((o) =>
            [o.orderId, o.customerName, o.status, o.totalPrice, o.orderDate].join(" ").toLowerCase().includes(q)
        );
    }, [activeSection, ordersData, searchQuery]);

    const filteredCustomers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (activeSection !== "customers" || !q) return customersData;
        return customersData.filter((c) =>
            [c.customerId, c.customerName, c.email, c.phone, c.loyalty].join(" ").toLowerCase().includes(q)
        );
    }, [activeSection, customersData, searchQuery]);

    const pageTitle = activeSection === "orders" ? "Orders" : activeSection === "customers" ? "Customers" : "Dashboard";
    const pageBreadcrumb = activeSection === "orders" ? "Home / Orders / Order List" : activeSection === "customers" ? "Home / Customers / Customer List" : "Home / Home Detail / Home Very Detail";

    return (
        <div className="min-h-screen bg-latar font-poppins text-teks">
            <div className="flex min-h-screen flex-col lg:flex-row">
                <Sidebar
                    activeSection={activeSection}
                    menuItems={menuItems}
                    onMenuClick={setActiveSection}
                    onAddMenu={() => {
                        const n = menuItems.filter((i) => i.id.startsWith("menu-")).length + 1;
                        setMenuItems((c) => [...c, { id: `menu-${n}`, label: `Menu ${n}`, removable: true }]);
                    }}
                    onRemoveMenu={(id) => {
                        setMenuItems((c) => {
                            const item = c.find((i) => i.id === id);
                            if (!item?.removable) return c;
                            const next = c.filter((i) => i.id !== id);
                            if (activeSection === id) setActiveSection(next[0]?.id ?? null);
                            return next;
                        });
                    }}
                />
                <main className="flex-1 p-4 md:p-6 xl:p-8">
                    {/* Jika activeSection adalah error page, render full screen error */}
                    {activeSection === "error-400" ? (
                        <Error400 />
                    ) : activeSection === "error-401" ? (
                        <Error401 />
                    ) : activeSection === "error-403" ? (
                        <Error403 />
                    ) : activeSection === "error-404" ? (
                        <Error404 />
                    ) : (
                        <>
                            <Header searchValue={searchQuery} onSearchChange={(e) => setSearchQuery(e.target.value)} />
                            <div className="mt-6 space-y-6">
                                <PageHeader 
                                    title={pageTitle} 
                                    breadcrumb={pageBreadcrumb}
                                >
                                    {activeSection === "orders" && (
                                        <button 
                                            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                                            onClick={() => setShowOrderForm(!showOrderForm)}
                                        >
                                            {showOrderForm ? "Hide Form" : "Add Orders"}
                                        </button>
                                    )}
                                    {activeSection === "customers" && (
                                        <button 
                                            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                                            onClick={() => setShowCustomerForm(!showCustomerForm)}
                                        >
                                            {showCustomerForm ? "Hide Form" : "Add Customer"}
                                        </button>
                                    )}
                                </PageHeader>
                                <Dashboard
                                    activeSection={activeSection}
                                    cards={filteredDashboardCards}
                                    orders={filteredOrders}
                                    customers={filteredCustomers}
                                    onAddOrder={(form) => {
                                        const newId = getNextOrderId(ordersData);
                                        const totalPrice = form.totalPrice.startsWith("Rp.") ? form.totalPrice : formatRupiah(parseRupiah(form.totalPrice));
                                        setOrdersData((c) => [{ 
                                            orderId: newId, 
                                            customerName: form.customerName.trim(), 
                                            status: form.status, 
                                            totalPrice, 
                                            orderDate: form.orderDate 
                                        }, ...c]);
                                        setShowOrderForm(false);
                                    }}
                                    onAddCustomer={(form) => {
                                        const newId = getNextCustomerId(customersData);
                                        setCustomersData((c) => [{ 
                                            customerId: newId, 
                                            customerName: form.customerName.trim(), 
                                            email: form.email.trim(), 
                                            phone: form.phone.trim(), 
                                            loyalty: form.loyalty 
                                        }, ...c]);
                                        setShowCustomerForm(false);
                                    }}
                                    searchQuery={searchQuery}
                                    isEmpty={filteredDashboardCards.length === 0}
                                    isOrdersEmpty={filteredOrders.length === 0}
                                    isCustomersEmpty={filteredCustomers.length === 0}
                                    showOrderForm={showOrderForm}
                                    showCustomerForm={showCustomerForm}
                                />
                    </div>
                    </>
                    )}
                </main>
            </div>
        </div>
    );
}

createRoot(document.getElementById("root"))
  .render(
      <BrowserRouter>
		      <App />
      </BrowserRouter>
  )
