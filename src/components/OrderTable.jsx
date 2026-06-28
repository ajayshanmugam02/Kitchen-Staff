import React from "react";

function OrderTable({ activeTab, search, filter }) {
  const orders = [
    {
      id: "#ORD-1071",
      category: "today",
      orderDate: "25 Jun 2026, 06:33 PM",
      type: "Dine In",
      items: 3,
      prepTime: "28 min",
      status: "New",
    },
    {
      id: "#ORD-1070",
      category: "today",
      orderDate: "25 Jun 2026, 06:18 PM",
      type: "Take Away",
      items: 2,
      prepTime: "24 min",
      status: "Completed",
    },
    {
      id: "#ORD-1069",
      category: "today",
      orderDate: "25 Jun 2026, 05:55 PM",
      type: "Delivery",
      items: 4,
      prepTime: "35 min",
      status: "Completed",
    },

    {
      id: "#ORD-1068",
      category: "week",
      orderDate: "24 Jun 2026, 07:12 PM",
      type: "Dine In",
      items: 5,
      prepTime: "42 min",
      status: "Completed",
    },
    {
      id: "#ORD-1067",
      category: "week",
      orderDate: "23 Jun 2026, 06:48 PM",
      type: "Take Away",
      items: 2,
      prepTime: "30 min",
      status: "Cancelled",
    },
    {
      id: "#ORD-1066",
      category: "week",
      orderDate: "22 Jun 2026, 08:15 PM",
      type: "Delivery",
      items: 6,
      prepTime: "48 min",
      status: "Completed",
    },

    ...Array.from({ length: 50 }, (_, i) => ({
      id: `#ORD-${1100 + i}`,
      category: "month",

      orderDate: `${(i % 28) + 1} Jun 2026, ${String(
        10 + (i % 10)
      ).padStart(2, "0")}:${String(
        10 + (i % 50)
      ).padStart(2, "0")} PM`,

      type:
        i % 3 === 0
          ? "Delivery"
          : i % 2 === 0
          ? "Take Away"
          : "Dine In",

      items: (i % 7) + 1,

      prepTime: `${20 + (i % 40)} min`,

      status:
  i % 7 === 0
    ? "Cancelled"
    : "Completed",
        
    })),
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTab = activeTab === order.category;

    const matchesFilter =
      filter === "All" ||
      filter === "All Orders" ||
      !filter ||
      order.type === filter;
      

    return (
  matchesSearch &&
  matchesTab &&
  matchesFilter
);
  });

  return (
    <div className="table-section">
      <table className="order-table">
        <thead>
          <tr>
            <th>Order #</th>
            <th>Date</th>
            <th>Type</th>
            <th>Items</th>
            <th>Prep Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>

              <td>{order.orderDate}</td>

              <td>
                <span className="type-badge">
                  {order.type}
                </span>
              </td>

              <td>{order.items}</td>

              <td>{order.prepTime}</td>

              <td>
                <span
                  className={`status-badge ${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </td>

              <td>
                <button
                  className="view-details"
                  onClick={() =>
                    alert(
                      `Order: ${order.id}
Date: ${order.orderDate}
Type: ${order.type}
Items: ${order.items}
Prep Time: ${order.prepTime}
Status: ${order.status}`
                    )
                  }
                >
                  View Details →
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredOrders.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            color: "#777",
          }}
        >
          No orders found
        </div>
      )}
    </div>
  );
}

export default OrderTable;