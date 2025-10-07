import React from "react";
import ReactSpeedometer from "react-d3-speedometer";
import CompleteSpeedometer from "../../Assests/CompleteSpeedometer.svg";

const ConcentricSpeedometer = (props) => {
  // Map value → –90°…+90°
  const angle = (props?.value / props?.maxValue) * 180 - 90;
  let { width, height } = props;

  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        width: "fit-content",
        height: "fit-content",
      }}
    >
      <img src={CompleteSpeedometer} style={{ height: "17vh" }} />

      {/* Custom SVG needle with responsive sizing */}
      <div
        style={{
          position: "absolute",
          bottom: "6%",
          left: "50%",
          transform: "translateX(-50%) translateY(3%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <svg
          viewBox="0 0 17 71"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: "3.78vh",
            height: "17vh",
            transform: `rotate(${angle}deg)`,
            transformOrigin: "50% 90%",
            transition: "transform 800ms ease-out",
            scale: "0.6",
          }}
        >
          <path
            d="M0.795532 62.9088H8.26659V0L0.795532 62.9088Z"
            fill="#003333"
          />
          <path d="M8.2666 0V62.9088H15.7372L8.2666 0Z" fill="#006666" />
          <path
            d="M8.26662 70.6834C12.8321 70.6834 16.5332 67.2029 16.5332 62.9096C16.5332 58.6162 12.8321 55.1357 8.26662 55.1357C3.70109 55.1357 0 58.6162 0 62.9096C0 67.2029 3.70109 70.6834 8.26662 70.6834Z"
            fill="url(#paint0_linear_1804_601)"
          />
          <path
            d="M8.2666 68.4056C11.4948 68.4056 14.1118 65.9447 14.1118 62.9089C14.1118 59.8731 11.4948 57.4121 8.2666 57.4121C5.03838 57.4121 2.42139 59.8731 2.42139 62.9089C2.42139 65.9447 5.03838 68.4056 8.2666 68.4056Z"
            fill="url(#paint1_linear_1804_601)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_1804_601"
              x1="0"
              y1="62.9096"
              x2="16.5328"
              y2="62.9096"
              gradientUnits="userSpaceOnUse"
            >
              <stop />
              <stop offset="1" stopColor="#336666" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_1804_601"
              x1="2.4209"
              y1="62.9089"
              x2="14.1118"
              y2="62.9089"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#336666" />
              <stop offset="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default ConcentricSpeedometer;
