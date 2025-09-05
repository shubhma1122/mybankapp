import CaseEFRGraphView from "./CaseEFRGraphView";
import { useState, useRef, useEffect } from "react";
import { api } from "../../../Utils/AxiosApi";
import useWindow from "../../../customHooks/useWindow";
import useElementSize from "../../../customHooks/useElementSize";

export default function CaseEFRGraphContainer({
  graphState,
  setToggleGraph,
  graphCaseId,
  personSessionId,
  caseData,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const windowDimensions = useWindow();
  const [containerRef, size] = useElementSize();

  const fetchGraphData = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await api.get(
        `/api/v1/entityrelationship?graph_case_id=${graphCaseId}&depth=${4}`,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (status !== 200) {
        if (status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", { replace: true });
        }
        throw new Error("Failed to Get Data");
      }
      console.log(data);
      setGraphData(data);
    } catch (error) {
      if (error.response?.status === 401) {
        ErrorToaster("Session Expired. Please login again ! ");
        navigate("/", { replace: true });
      } else {
        console.error("Error fetching data:", error);
      }
      console.error(`error in fetching graphData`, err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (graphState) {
      fetchGraphData();
    }
  }, [graphState]);

  return (
    <CaseEFRGraphView
      isLoading={isLoading}
      graphData={graphData}
      graphState={graphState}
      setToggleGraph={setToggleGraph}
      windowDimensions={windowDimensions}
      highlightCaseId={caseData?.id || ""}
      containerRef={containerRef}
      size={size}
    />
  );
}
