import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import "./pertemuan-5/assets/tailwind.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <AppRoutes />
    </BrowserRouter>
);
