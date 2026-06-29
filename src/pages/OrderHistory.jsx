import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import KitchenSidebar from "../components/KitchenSidebar";
import KitchenHeader from "../components/KitchenHeader";
import OrderTable from "../components/OrderTable";
import "./OrderHistory.css";

function OrderHistory() {
  const [activeTab, setActiveTab] = useState("today");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Orders");
  

  return (
    <div className="kds-layout">
      <KitchenSidebar />

      <div className="kds-content">
        <KitchenHeader />

        <div className="divider-line"></div>

        <div className="history-header">
          <div>
            <p className="archive-text">ARCHIVE</p>

            <h1 className="order-title">
              Order History
            </h1>

            <p className="order-subtitle">
              Lookup past orders, prep times and outcomes.
            </p>
          </div>

          <div className="top-actions">
            <div className="search-wrapper">
  <FaSearch className="search-icon" />

  <input
    className="action-search"
    type="text"
    placeholder="Search Order ID"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

        <input
  type="date"
  className="filter-btn"
/>

            <select
              className="filter-btn"
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
            >
              <option value="All Orders">
  All Orders
</option>

              <option value="Dine In">
                Dine In
              </option>

              <option value="Take Away">
                Take Away
              </option>

              <option value="Delivery">
                Delivery
              </option>
            </select>
          </div>
        </div>

        <div className="tabs">
          <button
            className={
              activeTab === "today"
                ? "active-tab"
                : ""
            }
            onClick={() =>
              setActiveTab("today")
            }
          >
            Today
          </button>

          <button
            className={
              activeTab === "week"
                ? "active-tab"
                : ""
            }
            onClick={() =>
              setActiveTab("week")
            }
          >
            This Week
          </button>

          <button
            className={
              activeTab === "month"
                ? "active-tab"
                : ""
            }
            onClick={() =>
              setActiveTab("month")
            }
          >
            This Month
          </button>
        </div>

    <OrderTable
  activeTab={activeTab}
  search={search}
  filter={filter}
/>
      </div>
    </div>
  );
}

export default OrderHistory;