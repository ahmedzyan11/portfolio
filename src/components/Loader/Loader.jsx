import { useEffect, useState } from "react";
import "./Loader.css";

export default function Loader({ finishLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            finishLoading();
          }, 400);

          return 100;
        }

        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [finishLoading]);

  return (
    <div className="loader">

      <div className="loader-content">

        <h1>
          <span>Ahmed</span> Zyan
        </h1>

        <p className="subtitle">
          Frontend Portfolio
        </p>

        <div className="loader-bar">

          <div
            className="loader-progress"
            style={{ width: `${progress}%` }}
          ></div>

        </div>

        <p className="loading-text">
          Loading... {progress}%
        </p>

      </div>

    </div>
  );
}