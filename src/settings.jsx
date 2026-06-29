import "./settings.css";

function Settings() {
  return (
    <div className="page">

      {/* Top Bar */}
      <div className="topbar">

        <div className="top-left">
          <p>KITCHEN DISPLAY SYSTEM</p>
          <h2>Live Orders Board</h2>
        </div>

        <div className="search-box">
          🔍
          <input
            type="text"
            placeholder="Search order number (e.g. ORD-1054)"
          />
        </div>

        <div className="top-right">

          <div className="time-box">
            🕒 06:33:50 PM
          </div>

          <div className="notification">
            🔔
            <span>3</span>
          </div>

          <div className="profile">
            <div className="avatar">AK</div>

            <div>
              <h4>Arjun K.</h4>
              <p>Kitchen Staff</p>
            </div>
          </div>

        </div>
      </div>

      {/* Heading */}
      <div className="heading">
        <span>WORKSPACE</span>
        <h1>Settings</h1>
        <p>Tune the display to your kitchen rhythm.</p>
      </div>

      {/* Kitchen Card */}
      <div className="kitchen-card">

        <div className="card-title">

          <div className="circle">
            🍽️
          </div>

          <div>
            <h2>Kitchen preferences</h2>
            <p>How orders flow into your station.</p>
          </div>

        </div>

        {/* Row 1 */}
        <div className="setting-row">

          <div>
            <h3>Auto-sort by oldest first</h3>
            <p>
              New orders appear at the top of each column.
            </p>
          </div>

          <label className="switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>

        </div>

        {/* Row 2 */}
        <div className="setting-row">

          <div>
            <h3>Highlight urgent orders</h3>
            <p>
              Pulsing red ring on cards over 20 min.
            </p>
          </div>

          <label className="switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>

        </div>

        {/* Row 3 */}
        <div className="setting-row">

          <div>
            <h3>Auto-archive after</h3>
            <p>
              Move completed orders to history.
            </p>
          </div>

          <select>
            <option>5 minutes</option>
            <option>10 minutes</option>
            <option>15 minutes</option>
          </select>

        </div>

      </div>
    </div>
  );
}

export default Settings;