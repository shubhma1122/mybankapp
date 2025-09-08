import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Box,
  Fade,
} from "@mui/material";
import GraphComponent from "../GraphComponent/index";

export default function CaseEFRGraphView({
  isLoading,
  graphState,
  setToggleGraph,
  graphData,
  windowDimensions,
  highlightCaseId,
  containerRef,
  size,
}) {
  return (
    <Dialog
      open={graphState}
      onClose={setToggleGraph}
      maxWidth={false}
      TransitionComponent={Fade}
      transitionDuration={0}
      hideBackdrop={false}
      PaperProps={{
        sx: {
          width: `${windowDimensions.x * 0.95}px`,
          height: `${windowDimensions.y * 0.95}px`,
          maxWidth: "none",
          maxHeight: "none",
          margin: 0,
        },
      }}
    >
      <DialogTitle>Existing Fraud Relationship</DialogTitle>
      <DialogContent
        sx={{
          padding: 0,
          height: `${windowDimensions.y * 0.95 - 120}px`,
          width: `${windowDimensions.x * 0.95}px`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
        ref={containerRef}
          style={{
            height: `${windowDimensions.y * 0.95 - 120}px`,
            width: `${windowDimensions.x * 0.95}px`,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {isLoading ? (
            <CircularProgress size={60} />
          ) : (
            <GraphComponent
              highlightCaseId={highlightCaseId ?? 0}
              windowDimensions={windowDimensions}
              graphData={graphData}
              containerRef={containerRef}
              size={size}
            />
          )}
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={setToggleGraph}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}


