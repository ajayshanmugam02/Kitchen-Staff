import { useEffect, useState } from "react";
import { FaBell, FaClock } from "react-icons/fa";

function KitchenHeader() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="kds-header">

      <div className="kds-header-left">
        <h4>KITCHEN DISPLAY SYSTEM</h4>
        <h2>Live Orders Board</h2>
      </div>

      <div className="time-box">

        <div className="clock-box">
          <FaClock />
          <span>
            {time.toLocaleTimeString()}
          </span>
        </div>

        <div className="notification-box">
  <FaBell />
</div>

        <div className="staff-box">
          Kitchen Staff
        </div>

      </div>

    </div>
  );
}

export default KitchenHeader;