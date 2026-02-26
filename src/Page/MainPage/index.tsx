import { useState } from "react";
import "./style.css";

export default function MainPage() {
  const [isDoorOpen, setIsDoorOpen] = useState<boolean>(false);
  const flor: { flor: string }[] = [
    {
      flor: "0px",
    },
    {
      flor: "190px",
    },
    {
      flor: "380px",
    },
    {
      flor: "570px",
    },
    {
      flor: "745px",
    },
  ];

  const handleFlorClick = (florVal: any, florIndex: number) => {
    console.log(florVal.flor, florIndex);
    const car = document.querySelector<HTMLElement>("#car");
    if (car) {
      car.style.transform = `translateY(${florVal.flor})`;
    }
  };

  return (
    <>
      <div className="mainPageSection">
        <div className="mainColam">
          <div className="florNumBox">
            {flor.map((val, i) => (
              <div
                className="florNum"
                onClick={() => handleFlorClick(val, i + 1)}
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div id="car" className="liftCar">
            <div className="doorFrame">
              <div className={isDoorOpen ? "doorL" : "doorL doorLClose"}></div>
              <div className={isDoorOpen ? "doorR" : "doorR doorRClose"}></div>
            </div>

            <div className="contronPanal">
                <div className="doorCrlBtnBox">
                <p onClick={() => setIsDoorOpen(false)}>Close</p>
                <p onClick={() => setIsDoorOpen(true)}>Open</p>
                </div>
                <div className="numPade">
                  {flor.map((val, i) => (
                    <p className="numBtn"  onClick={() => handleFlorClick(val, i + 1)}>{i + 1}</p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
