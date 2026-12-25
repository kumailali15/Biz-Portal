import { useMemo, useState } from "react";
import { customers } from "../data.js";

export default function Customers() {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("name");

  const filteredCustomers = useMemo(() => {
    const searchText = search.toLowerCase();
    return customers
      .filter((customer) =>
        customer.name.toLowerCase().includes(searchText) ||
        customer.email.toLowerCase().includes(searchText) ||
        customer.city.toLowerCase().includes(searchText)
      )
      .sort((a, b) => {
        if (sortOrder === "amount") return b.amount - a.amount;
        if (sortOrder === "orders") return b.orders - a.orders;
        return a.name.localeCompare(b.name);
      });
  }, [search, sortOrder]);

  return (
    <section>
      <h2 className="page-title">Customer Records</h2>
      <div className="content-card table-card">
        <div className="table-tools">
          <input
            type="search"
            placeholder="Search name, email, or city..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search customers"
          />
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} aria-label="Sort customers">
            <option value="name">Sort by name</option>
            <option value="amount">Highest amount</option>
            <option value="orders">Most orders</option>
          </select>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>City</th><th>Orders</th><th>Amount (PKR)</th></tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.city}</td>
                  <td>{customer.orders}</td>
                  <td>{customer.amount.toLocaleString()}</td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && (
                <tr><td colSpan="5" className="empty-message">No customers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
