import { Box, Typography, CircularProgress } from "@mui/material";
import SliderTabButton from "../../SharedComponents/TabSwitch";
import ConcentricSpeedometer from "../ConcentricSpeedometer";

/*  View is 100 % identical to original JSX (no logic)               */
const RulesManagerSection1View = ({
  speedometerValues,
  isSpeedometerVisible,      /* kept for parity – currently unused */
  isLoading,                 /* kept for parity – currently unused */
  xy                         /* not referenced now but passed through */
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        height: "17vh",
        overflow: "hidden",
      }}
    >
      {/* ─────────── Left-hand Header ─────────── */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          marginLeft: "0px",
          position: "relative",
        }}
      >
        <div>
          <SliderTabButton />
        </div>

        <Typography
          sx={{
            color: "#000000",
            fontSize: "3.2vh",
            fontWeight: 700,
            lineHeight: "normal",
            textAlign: "left",
            marginTop: "auto",
            marginBottom: "auto",
            fontWeight: "800",
          }}
        >
          Manage Rules
        </Typography>
      </Box>

      {/* ─────────── Right-hand Speedometer ─────────── */}
      <Box>
        {/* original loading UI was commented out – preserved as-is */}
        <ConcentricSpeedometer
          width={250}
          height={150}
          maxValue={speedometerValues?.maxValue || 1}
          value={speedometerValues?.value || 0}
          textColor="transparent"
          labelFontSize="0px"
          valueTextFontSize="0px"
        />
      </Box>
    </Box>
  );
};

export default RulesManagerSection1View;
