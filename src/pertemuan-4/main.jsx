import { createRoot } from "react-dom/client";
import TailwindCSS from "./TailwindCSS";
import './tailwind.css';
import FrameworkList from "./FrameworkList";
import FrameworkListSearchFilter from "./FrameworkListSearchFilter";

createRoot(document.getElementById("root"))
    .render(
        <div>
            {/* <TailwindCSS/> */}
            {/* <FrameworkList/> */}
            <FrameworkListSearchFilter />
        </div>
    )

