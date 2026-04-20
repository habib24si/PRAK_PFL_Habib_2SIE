import { useState } from "react";

export default function Customers({ customers, onAddCustomer, isCustomersEmpty }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        city: "",
    });

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.name || !form.email) return;

        onAddCustomer(form);
        setForm({ name: "", email: "", city: "" });
    }

    return (
        <div className="panel-card">
            <h2>Customers</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Name"
                    value={form.name}
                    onChange={(e)=>setForm({...form, name:e.target.value})}/>
                <input placeholder="Email"
                    value={form.email}
                    onChange={(e)=>setForm({...form, email:e.target.value})}/>
                <button type="submit">Tambah</button>
            </form>

            {isCustomersEmpty ? (
                <p>No data</p>
            ) : (
                customers.map((c) => (
                    <div key={c.id}>{c.name}</div>
                ))
            )}
        </div>
    );
}