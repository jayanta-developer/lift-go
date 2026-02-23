import React, { useState } from "react";
import "./style.css";

import liftBG from "../../assets/Hydraulic-Passenger-Lift.jpg"

export default function MainPage() {
  const flor = [1, 2, 3, 4, 5];
  const [isDoorOpen, setIsDoorOpen] = useState<boolean>(false);

  return (
    <>
      <div className="mainPageSection">
        <div className="mainColam">
          <div className="florNumBox">
            {flor.map((val) => (
              <div>{val}</div>
            ))}
          </div>

          <div className="liftCar">
            <div className="doorFrame">
              <div className={isDoorOpen ? "doorL" : "doorL doorLClose"}></div>
              <div className={isDoorOpen ? "doorR" : "doorR doorRClose"}></div>
            </div>

            <div className="NumPad">
              <div className="numDoorBtn">
                <p onClick={() => setIsDoorOpen(false)}>Close</p>
                <p onClick={() => setIsDoorOpen(true)}>Open</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
