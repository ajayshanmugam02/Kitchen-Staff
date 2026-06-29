import {
  FaClipboardList,
  FaHistory,
  FaCog,
} from "react-icons/fa";

import { GiChefToque } from "react-icons/gi";

function KitchenSidebar() {
  return (
    <div className="kds-sidebar">
      <div className="kds-logo">
        <div className="logo-circle">
          <GiChefToque />
        </div>

        <div>
          <h2>Saffron KDS</h2>
          <p>Kitchen Display</p>
        </div>
      </div>

      <p className="workspace-title">WORKSPACE</p>

      <ul className="kds-menu">
        <li>
          <FaClipboardList />
          <span>Kitchen Orders</span>
        </li>

        <li className="active">
          <FaHistory />
          <span>Order History</span>
          <span className="menu-dot"></span>
        </li>

        <li>
          <FaCog />
          <span>Settings</span>
        </li>
      </ul>
    </div>
  );
}

export default KitchenSidebar;