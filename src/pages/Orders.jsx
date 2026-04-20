import { useState } from "react";

export default function Orders({ orders, onAddOrder, searchQuery, isOrdersEmpty }) {
    const [orderForm, setOrderForm] = useState({
        customer: "",
        item: "",
        total: "",
        status: "Preparing",
    });

    function handleSubmitOrder(e) {
        e.preventDefault();
        if (!orderForm.customer || !orderForm.item || !orderForm.total) return;

        onAddOrder(orderForm);
        setOrderForm({ customer: "", item: "", total: "", status: "Preparing" });
    }

    return (
        <div className="panel-card">
            <div className="panel-title">Recent Orders</div>

            <form onSubmit={handleSubmitOrder}>
                <input placeholder="Customer" value={orderForm.customer}
                    onChange={(e)=>setOrderForm({...orderForm, customer:e.target.value})}/>
                <input placeholder="Item" value={orderForm.item}
                    onChange={(e)=>setOrderForm({...orderForm, item:e.target.value})}/>
                <input placeholder="Total" value={orderForm.total}
                    onChange={(e)=>setOrderForm({...orderForm, total:e.target.value})}/>
                <button type="submit">Tambah</button>
            </form>

            {isOrdersEmpty ? (
                <p>No data</p>
            ) : (
                orders.map((o) => (
                    <div key={o.id}>{o.customer} - {o.item}</div>
                ))
            )}
        </div>
    );
}