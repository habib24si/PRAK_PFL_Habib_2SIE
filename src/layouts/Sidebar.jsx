import { FaHeadphonesAlt, FaList, FaPlus, FaThLarge, FaTrashAlt } from "react-icons/fa";
import { NavLink } from "react-router-dom";

// Class dasar menu
const menuClass = `flex cursor-pointer items-center rounded-xl p-4 space-x-2`;

function MenuIcon({ menuId }) {
    if (menuId === "dashboard") return <FaThLarge />;
    if (menuId === "orders") return <FaList />;
    if (menuId === "customers") return <FaHeadphonesAlt />;
    return <FaPlus />;
}

function SidebarMenuItem({ id, label, removable, onClick, onRemove }) {
    const path = id === "dashboard" ? "/" : `/${id}`;

    return (
        <li>
            <div className="flex items-center justify-between">
                
                {}
                <NavLink
                    to={path}
                    className={({ isActive }) =>
                        `${menuClass} ${
                            isActive
                                ? "text-green-700 bg-green-200 font-extrabold"
                                : "text-gray-600 hover:text-green-600 hover:bg-green-200 hover:font-extrabold"
                        }`
                    }
                    onClick={() => onClick(id)}
                >
                    <MenuIcon menuId={id} />
                    <span>{label}</span>
                </NavLink>

                {/* Tombol Hapus */}
                {removable && (
                    <button
                        type="button"
                        className="ml-2 text-red-500 hover:text-red-700"
                        onClick={() => onRemove(id)}
                    >
                        <FaTrashAlt />
                    </button>
                )}
            </div>
        </li>
    );
}

export default function Sidebar({ activeSection, menuItems, onMenuClick, onAddMenu, onRemoveMenu }) {
    return (
        <div className="w-64 h-screen bg-white shadow-lg flex flex-col justify-between">
            
            {/* Logo */}
            <div className="p-6">
                <span className="text-2xl font-bold">
                    Gacor <b className="text-green-600">.</b>
                </span>
                <p className="text-sm text-gray-500">Dashboard Gacor</p>
            </div>

            {/* Menu */}
            <div className="px-4">
                <ul className="space-y-2">
                    {menuItems.map((item) => (
                        <SidebarMenuItem
                            key={item.id}
                            id={item.id}
                            label={item.label}
                            removable={item.removable}
                            onClick={onMenuClick}
                            onRemove={onRemoveMenu}
                        />
                    ))}
                </ul>
            </div>

            {/* Footer */}
            <div className="p-4 border-t">
                <div className="bg-green-100 p-4 rounded-xl">
                    <p className="text-sm mb-2">
                        Please organize your menus through button below!
                    </p>
                    <button
                        className="bg-green-500 text-white px-3 py-2 rounded-lg w-full hover:bg-green-600"
                        onClick={onAddMenu}
                    >
                        Tambah Menu
                    </button>
                </div>

                <img
                    className="mt-4 rounded-xl"
                    src="/img/gambar.jpg"
                    alt="Footer avatar"
                />

                <p className="text-xs text-center mt-3 text-gray-400">
                    Gacor Restaurant Admin Dashboard
                </p>
                <p className="text-xs text-center text-gray-400">
                    &copy; 2025 All Right Reserved
                </p>
            </div>
        </div>
    );
}