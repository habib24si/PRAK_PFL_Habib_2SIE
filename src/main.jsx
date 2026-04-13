import { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { FaShoppingCart, FaTruck, FaBan, FaDollarSign, FaHeadphonesAlt, FaList, FaPlus, FaThLarge, FaTrashAlt, FaBell, FaSearch } from "react-icons/fa";
import { FcAreaChart } from "react-icons/fc";
import { SlSettings } from "react-icons/sl";
import "./pertemuan-5/assets/tailwind.css";

// PageHeader Component
function PageHeader({ title, subtitle, actionLabel }) {
    const breadcrumbItems = subtitle.split(" /").map((item) => item.trim()).filter(Boolean);

    return (
        <div id="pageheader-container">
            <div id="pageheader-left">
                <span id="page-title">{title}</span>
                <div id="breadcrumb-links">
                    {breadcrumbItems.map((item, index) => (
                        <div key={`${item}-${index}`}>
                            <span id={index === 0 ? "breadcrumb-home" : "breadcrumb-current"}>
                                {item}
                            </span>
                            {index < breadcrumbItems.length - 1 ? (
                                <span id="breadcrumb-separator"> / </span>
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>
            <div id="action-button">
                <button id="add-button">{actionLabel}</button>
            </div>
        </div>
    );
}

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
    return (
        <li>
            <div className="sidebar-menu-row" data-active={isActive ? "true" : "false"}>
                <button
                    type="button"
                    id={id === "dashboard" ? "menu-1" : id === "orders" ? "menu-2" : id === "customers" ? "menu-3" : id}
                    className="sidebar-menu-button"
                    onClick={() => onClick(id)}
                >
                    <MenuIcon menuId={id} />
                    <span>{label}</span>
                </button>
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
}) {
    const [orderForm, setOrderForm] = useState({
        customer: "",
        item: "",
        total: "",
        status: "Preparing",
    });

    const [customerForm, setCustomerForm] = useState({
        name: "",
        email: "",
        city: "",
        totalOrder: "",
        tier: "Bronze",
    });

    const iconMap = {
        cart: FaShoppingCart,
        truck: FaTruck,
        ban: FaBan,
        money: FaDollarSign,
    };

    function getOrderStatusClass(status) {
        if (status === "Delivered") return "order-status delivered";
        if (status === "On Delivery") return "order-status on-delivery";
        if (status === "Preparing") return "order-status preparing";
        return "order-status canceled";
    }

    function getTierClass(tier) {
        if (tier === "Platinum") return "customer-tier platinum";
        if (tier === "Gold") return "customer-tier gold";
        if (tier === "Silver") return "customer-tier silver";
        return "customer-tier bronze";
    }

    function handleSubmitOrder(event) {
        event.preventDefault();
        if (!orderForm.customer.trim() || !orderForm.item.trim() || !orderForm.total.trim()) return;
        onAddOrder(orderForm);
        setOrderForm({ customer: "", item: "", total: "", status: "Preparing" });
    }

    function handleSubmitCustomer(event) {
        event.preventDefault();
        if (!customerForm.name.trim() || !customerForm.email.trim() || !customerForm.city.trim()) return;
        onAddCustomer(customerForm);
        setCustomerForm({ name: "", email: "", city: "", totalOrder: "", tier: "Bronze" });
    }

    if (activeSection === "orders") {
        return (
            <div id="dashboard-container">
                <div className="panel-card">
                    <div className="panel-title">Recent Orders</div>
                    <form className="quick-add-form" onSubmit={handleSubmitOrder} noValidate>
                        <input
                            type="text"
                            placeholder="Customer name"
                            value={orderForm.customer}
                            onChange={(e) => setOrderForm((c) => ({ ...c, customer: e.target.value }))}
                        />
                        <input
                            type="text"
                            placeholder="Menu item"
                            value={orderForm.item}
                            onChange={(e) => setOrderForm((c) => ({ ...c, item: e.target.value }))}
                        />
                        <input
                            type="text"
                            placeholder="Total"
                            value={orderForm.total}
                            onChange={(e) => setOrderForm((c) => ({ ...c, total: e.target.value }))}
                        />
                        <select value={orderForm.status} onChange={(e) => setOrderForm((c) => ({ ...c, status: e.target.value }))}>
                            <option value="Preparing">Preparing</option>
                            <option value="On Delivery">On Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Canceled">Canceled</option>
                        </select>
                        <button type="submit">Add Order</button>
                    </form>
                    {isOrdersEmpty ? (
                        <div id="dashboard-empty-state">No orders found for <b>{searchQuery}</b></div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="panel-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Item</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id}>
                                            <td>{order.id}</td>
                                            <td>{order.customer}</td>
                                            <td>{order.item}</td>
                                            <td>{order.total}</td>
                                            <td>
                                                <span className={getOrderStatusClass(order.status)}>{order.status}</span>
                                            </td>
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
                    <form className="quick-add-form" onSubmit={handleSubmitCustomer} noValidate>
                        <input
                            type="text"
                            placeholder="Customer name"
                            value={customerForm.name}
                            onChange={(e) => setCustomerForm((c) => ({ ...c, name: e.target.value }))}
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            value={customerForm.email}
                            onChange={(e) => setCustomerForm((c) => ({ ...c, email: e.target.value }))}
                        />
                        <input
                            type="text"
                            placeholder="City"
                            value={customerForm.city}
                            onChange={(e) => setCustomerForm((c) => ({ ...c, city: e.target.value }))}
                        />
                        <input
                            type="number"
                            placeholder="Total order"
                            value={customerForm.totalOrder}
                            onChange={(e) => setCustomerForm((c) => ({ ...c, totalOrder: e.target.value }))}
                        />
                        <select value={customerForm.tier} onChange={(e) => setCustomerForm((c) => ({ ...c, tier: e.target.value }))}>
                            <option value="Bronze">Bronze</option>
                            <option value="Silver">Silver</option>
                            <option value="Gold">Gold</option>
                            <option value="Platinum">Platinum</option>
                        </select>
                        <button type="submit">Add Customer</button>
                    </form>
                    {isCustomersEmpty ? (
                        <div id="dashboard-empty-state">No customers found for <b>{searchQuery}</b></div>
                    ) : (
                        <div className="customers-grid">
                            {customers.map((customer) => (
                                <article key={customer.id} className="customer-card">
                                    <div className="customer-head">
                                        <div>
                                            <p className="customer-name">{customer.name}</p>
                                            <p className="customer-email">{customer.email}</p>
                                        </div>
                                        <span className={getTierClass(customer.tier)}>{customer.tier}</span>
                                    </div>
                                    <div className="customer-meta">
                                        <span>{customer.id}</span>
                                        <span>{customer.city}</span>
                                        <span>{customer.totalOrder} Orders</span>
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
];

const orderRows = [
    { id: "001", customer: "habib", item: "Ayam", total: "Rp.78.000", status: "Preparing" },
    { id: "002", customer: "syadira", item: "Kebab", total: "Rp.92.000", status: "On Delivery" },
    { id: "003", customer: "akbar", item: "Burger", total: "Rp.105.000", status: "Delivered" },
    { id: "004", customer: "budi", item: "Coffe", total: "Rp.64.000", status: "Canceled" },
    { id: "005", customer: "andi", item: "Pizza", total: "Rp.88.000", status: "Preparing" },
];

const customerRows = [
    { id: "001", name: "habib", email: "habib@email.com", totalOrder: 14, city: "Bandung", tier: "Gold" },
    { id: "002", name: "syadira ", email: "syadira@email.com", totalOrder: 9, city: "Jakarta", tier: "Silver" },
    { id: "003", name: "akbar", email: "akbar@email.com", totalOrder: 21, city: "Surabaya", tier: "Platinum" },
    { id: "004", name: "budi", email: "budi@email.com", totalOrder: 5, city: "Malang", tier: "Bronze" },
    { id: "005", name: "andi", email: "andi@email.com", totalOrder: 12, city: "Semarang", tier: "Gold" },
];

function parseRupiah(value) {
    return Number(String(value).replace(/[^0-9]/g, "") || 0);
}

function formatRupiah(value) {
    return `Rp.${new Intl.NumberFormat("id-ID").format(value)}`;
}

function getNextId(items) {
    const maxId = items.reduce((max, item) => {
        const num = Number(String(item.id).replace(/[^0-9]/g, ""));
        return num > max ? num : max;
    }, 0);
    return String(maxId + 1).padStart(3, "0");
}

// Main App
function App() {
    const [activeSection, setActiveSection] = useState("dashboard");
    const [searchQuery, setSearchQuery] = useState("");
    const [menuItems, setMenuItems] = useState(initialMenuItems);
    const [ordersData, setOrdersData] = useState(orderRows);
    const [customersData, setCustomersData] = useState(customerRows);

    const dashboardCards = useMemo(() => {
        const totalOrders = ordersData.length;
        const totalDelivered = ordersData.filter((i) => i.status === "Delivered").length;
        const totalCanceled = ordersData.filter((i) => i.status === "Canceled").length;
        const totalRevenue = ordersData.reduce(
            (t, i) => t + (i.status === "Canceled" ? 0 : parseRupiah(i.total)),
            0
        );

        return [
            { id: "orders", icon: "cart", value: String(totalOrders), label: "Total Orders" },
            { id: "delivered", icon: "truck", value: String(totalDelivered), label: "Total Delivered" },
            { id: "canceled", icon: "ban", value: String(totalCanceled), label: "Total Canceled" },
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
            [o.id, o.customer, o.item, o.status].join(" ").toLowerCase().includes(q)
        );
    }, [activeSection, ordersData, searchQuery]);

    const filteredCustomers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (activeSection !== "customers" || !q) return customersData;
        return customersData.filter((c) =>
            [c.id, c.name, c.email, c.city, c.tier].join(" ").toLowerCase().includes(q)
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
                    <Header searchValue={searchQuery} onSearchChange={(e) => setSearchQuery(e.target.value)} />
                    <div className="mt-6 space-y-6">
                        <PageHeader title={pageTitle} subtitle={pageBreadcrumb} actionLabel="Add Button" />
                        <Dashboard
                            activeSection={activeSection}
                            cards={filteredDashboardCards}
                            orders={filteredOrders}
                            customers={filteredCustomers}
                            onAddOrder={(form) => {
                                const newId = getNextId(ordersData);
                                const total = formatRupiah(parseRupiah(form.total));
                                setOrdersData((c) => [{ id: newId, customer: form.customer.trim(), item: form.item.trim(), total, status: form.status }, ...c]);
                            }}
                            onAddCustomer={(form) => {
                                const newId = getNextId(customersData);
                                setCustomersData((c) => [{ id: newId, name: form.name.trim(), email: form.email.trim(), totalOrder: Number(form.totalOrder || 0), city: form.city.trim(), tier: form.tier }, ...c]);
                            }}
                            searchQuery={searchQuery}
                            isEmpty={filteredDashboardCards.length === 0}
                            isOrdersEmpty={filteredOrders.length === 0}
                            isCustomersEmpty={filteredCustomers.length === 0}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

createRoot(document.getElementById("root")).render(<App />);
