import { useState, useRef, useCallback } from "react";
import "./style.css";

// ── Queue hook ──────────────────────────────────────────────
type EventHandler = () => Promise<void>;

function useEventQueue() {
  const queue = useRef<EventHandler[]>([]);
  const isProcessing = useRef(false);

  const processNext = useCallback(async () => {
    if (isProcessing.current || queue.current.length === 0) return;

    isProcessing.current = true;
    const handler = queue.current.shift()!;

    try {
      await handler();
    } finally {
      isProcessing.current = false;
      processNext(); // ← automatically picks up the next floor
    }
  }, []);

  const enqueue = useCallback(
    (handler: EventHandler) => {
      queue.current.push(handler);
      processNext();
    },
    [processNext],
  );

  return { enqueue };
}

// Wait for a specific CSS property's transition to finish
function waitForTransition(el: HTMLElement, property?: string): Promise<void> {
  return new Promise((resolve) => {
    el.addEventListener(
      "transitionend",
      (e: TransitionEvent) => {
        // If a property is specified, only resolve when that one finishes
        if (!property || e.propertyName === property) {
          resolve();
        }
      },
      { once: true },
    );
  });
}
// ── Helper: sleep ───────────────────────────────────────────
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function MainPage() {
  const [isDoorOpen, setIsDoorOpen] = useState<boolean>(false);
  const { enqueue } = useEventQueue();

  const flor: { flor: string }[] = [
    { flor: "0px" },
    { flor: "190px" },
    { flor: "380px" },
    { flor: "570px" },
    { flor: "745px" },
  ];

  const handleFlorClick = (florVal: { flor: string }, florIndex: number) => {
    console.log(florVal.flor, florIndex);    

    // Each click just adds to the queue — no duplicate prevention needed
    enqueue(async () => {
      const car = document.querySelector<HTMLElement>("#car");
      const door = document.querySelector<HTMLElement>(".doorL");
      if (!car || !door) return;

      // 1. Make sure door is closed before moving
      //    (if it's already closed this resolves immediately via the check below)
      if (isDoorOpen) {
        setIsDoorOpen(false);
        await waitForTransition(door, "transform"); // wait for door close animation
      }

      // 2. Move the elevator
      car.style.transform = `translateY(${florVal.flor})`;
      await waitForTransition(car, "transform"); // wait for car to arrive
      console.log(`Arrived at floor ${florIndex}`);

      // 3. Open door
      setIsDoorOpen(true);
      await sleep(3000);

      // 4. Close door and wait before allowing next queued floor
      setIsDoorOpen(false);
      await waitForTransition(door, "transform"); // door fully closed
      // ← queue now picks up next floor
    });
  };

  const handleOpenDoor = () => {
    setIsDoorOpen(true);
    setTimeout(() => setIsDoorOpen(false), 3000);
  };

  return (
    <>
      <div className="mainPageSection">
        <div className="mainColam">
          <div className="florNumBox">
            {flor.map((val, i) => (
              <div
                key={i}
                className="florNum"
                onClick={() => handleFlorClick(val, i + 1)}
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div id="car" className="liftCar">
            <div className="doorFrame">
              <div
                id="doorL"
                className={isDoorOpen ? "doorL" : "doorL doorLClose"}
              />
              <div className={isDoorOpen ? "doorR" : "doorR doorRClose"} />
            </div>

            <div className="contronPanal">
              <div className="doorCrlBtnBox">
                <p onClick={() => setIsDoorOpen(false)}>Close</p>
                <p onClick={handleOpenDoor}>Open</p>
              </div>
              <div className="numPade">
                {flor.map((val, i) => (
                  <p
                    key={i}
                    className="numBtn"
                    onClick={() => handleFlorClick(val, i + 1)}
                  >
                    {i + 1}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
