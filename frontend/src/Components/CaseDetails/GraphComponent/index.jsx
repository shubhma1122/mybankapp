import ForceGraph2D from "react-force-graph-2d";
import { useState, useRef, useEffect } from "react";
import * as d3 from "d3-force";

function NodeTooltip({ node, position, isVisible }) {
  if (!isVisible || !node || !position) return null;

  const nodeType = node.id.split("/")[0];

  const getTooltipContent = () => {
    switch (nodeType) {
      case "case":
        return (
          <div>
            <div className="tooltip-header">Person Details</div>



            <div className="tooltip-item">
              <strong>Case ID:</strong> {node.case_id}
            </div>
            <div className="tooltip-item">
              <strong>Risk Score:</strong> {node.risk_score}
            </div>
            <div className="tooltip-item">
              <strong>Lead ID:</strong> {node.lead_id}
            </div>






          </div>
        );
      case "mobile":
        return (
          <div>
            <div className="tooltip-header">Mobile Details</div>



            <div className="tooltip-item">
              <strong>Mobile:</strong> {node.mobile}
            </div>
          </div>
        );
      case "email":
        return (
          <div>
            <div className="tooltip-header">Email Details</div>



            <div className="tooltip-item">
              <strong>Email:</strong> {node.email}
            </div>
          </div>
        );
      case "device":
        return (
          <div>
            <div className="tooltip-header">Device Details</div>



            <div className="tooltip-item">
              <strong>Fingerprint:</strong> {node.fingerprint}
            </div>
          </div>
        );
      case "ip":
        return (
          <div>
            <div className="tooltip-header">IP Details</div>



            <div className="tooltip-item">
              <strong>IP Address:</strong> {node.ip}
            </div>
          </div>
        );
      default:
        return (
          <div>
            <div className="tooltip-header">Node Details</div>



          </div>
        );
    }
  };

  return (
    <div
      className="node-tooltip"
      style={{
        position: "absolute",
        left: position.x + 10,
        top: position.y - 10,
        transform: "translateY(-100%)",
        pointerEvents: "none",
        zIndex: 1000,
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        color: "white",
        padding: "10px",
        borderRadius: "6px",
        fontSize: "12px",
        maxWidth: "250px",
        wordWrap: "break-word",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      {getTooltipContent()}
      <style jsx>{`
        .tooltip-header {
          font-weight: bold;
          font-size: 13px;
          margin-bottom: 8px;
          color: #ffd700;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          padding-bottom: 4px;
        }
        .tooltip-item {
          margin-bottom: 4px;
          line-height: 1.4;
        }
        .tooltip-item strong {
          color: #ccc;
        }
      `}</style>
    </div>
  );
}

function Component({ highlightCaseId, windowDimensions, containerRef, graphData }) {



  const fgRef = useRef();
  const [isInitialRender, setIsInitialRender] = useState(true);


  const containerWidth = windowDimensions.x * 0.95;
  const containerHeight = windowDimensions.y * 0.95 - 120;


  const [tooltip, setTooltip] = useState({
    visible: false,
    node: null,
    position: { x: 0, y: 0 },
  });


  useEffect(() => {
    if (fgRef.current && containerWidth > 0 && containerHeight > 0) {
      const fg = fgRef.current;
      fg.d3Force("collide", d3.forceCollide().radius((node) => (node.__radius || 28) + 40).strength(1.0));









      fg.d3Force("charge").strength(-200).distanceMax(300);
      fg.d3Force("link").distance(100).strength(0.4);


      fg.d3Force("center", d3.forceCenter(containerWidth / 2, containerHeight / 2));


      if (isInitialRender) {

        fg.centerAt(0, 0);
        fg.zoom(1);


        for (let i = 0; i < 100; i++) {
          fg.d3Force("simulation")?.tick();
        }


        setTimeout(() => {
          if (fg && containerWidth && containerHeight && isInitialRender) {
            fg.zoomToFit(400, 50);
            setIsInitialRender(false);
          }
        }, 500);
      }
    }
  }, [containerWidth, containerHeight, isInitialRender]);


  useEffect(() => {
    const handleMouseMove = (event) => {
      if (tooltip.visible) {
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (containerRect) {
          setTooltip((prev) => ({
            ...prev,
            position: {
              x: event.clientX - containerRect.left,
              y: event.clientY - containerRect.top,
            },
          }));
        }
      }
    };

    if (tooltip.visible) {
      document.addEventListener("mousemove", handleMouseMove);
      return () => document.removeEventListener("mousemove", handleMouseMove);
    }
  }, [tooltip.visible, containerRef]);

  const isValidNumber = (value) => typeof value === "number" && isFinite(value) && !isNaN(value);





  const getTextWidth = (text, font, ctx) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  };


  const calculateNodeRadius = (node, ctx) => {
    const nodeType = node.id.split("/")[0];
    const mainFontSize = 9;
    const detailFontSize = 7;

    let maxWidth = 0;
    const padding = 8;


    const mainFont = `bold ${mainFontSize}px Sans-Serif`;
    const detailFont = `${detailFontSize}px Sans-Serif`;


    const labelWidth = getTextWidth(getNodeLabel(node), mainFont, ctx);
    maxWidth = Math.max(maxWidth, labelWidth);
    if (nodeType === "case") {


      if (node.case_id) {
        const caseWidth = getTextWidth(node.case_id.toString(), detailFont, ctx);




        maxWidth = Math.max(maxWidth, caseWidth);
      }
      if (node.risk_score) {
        const riskWidth = getTextWidth(node.risk_score, detailFont, ctx);
        maxWidth = Math.max(maxWidth, riskWidth);
      }
    } else if (nodeType === "mobile" && node.mobile) {
      const mobileWidth = getTextWidth(node.mobile, detailFont, ctx);
      maxWidth = Math.max(maxWidth, mobileWidth);
    }


    const calculatedRadius = Math.max(maxWidth / 2 + padding, 30);
    return Math.min(calculatedRadius, 80);
  };


  const getNodeColor = (node) => {
    const nodeType = node.id.split("/")[0];
    if (nodeType === "case") {
      const colorP = { P1: "#C60000", P2: "#FE0000", P3: "#F7BA00", P4: "#91D14D", P5: "#01AE4D" };
      return node.risk_score && colorP[node.risk_score] ? colorP[node.risk_score] : "rgba(52, 152, 219, 0.8)";









    }

    return "rgba(193, 191, 191, 1)";
  };


  const getNodeLabel = (node) => {
    const nodeType = node.id.split("/")[0];
    if (nodeType === "case") return "CaseId";
    if (nodeType === "email") return "Email";
    if (nodeType === "device") return "Device";
    if (nodeType === "mobile") return "Mobile";
    if (nodeType === "ip") return "IP";
    return nodeType.toUpperCase();
  };

  return (
    <>
      <ForceGraph2D
        ref={fgRef}
        width={containerWidth}
        height={containerHeight}
        graphData={graphData}
        nodeVal={0}
        nodeCanvasObject={(node, ctx) => {
          if (!isValidNumber(node.x) || !isValidNumber(node.y)) return;




          const nodeType = node.id.split("/")[0];
          const label = getNodeLabel(node);


          const radius = calculateNodeRadius(node, ctx);
          if (!isValidNumber(radius) || radius <= 0) return;






          node.__radius = radius;

          const isHighlighted = nodeType === "case" && node.case_id === highlightCaseId;



          // NEW: Draw a sharp, multi-stop gradient from white to black
          if (isHighlighted) {
            const haloRadius = radius + 10; // Keep the halo relatively thin

            // Create a radial gradient with multiple stops for a sharp transition
            const haloGradient = ctx.createRadialGradient(
              node.x, node.y, radius,    // Inner circle starts at the node's edge
              node.x, node.y, haloRadius // Outer circle is where the halo ends
            );

            // Define the sharp white-to-black gradient with specified opacities
            // The positions (first argument) determine how fast the colors change.
            haloGradient.addColorStop(0,    'rgba(255, 255, 255, 0.9)'); // Start bright white
            haloGradient.addColorStop(0.3,  'rgba(200, 200, 200, 0.7)'); // Quickly fade to grey
            haloGradient.addColorStop(0.6,  'rgba(50, 50, 50, 0.5)');   // Shift to dark grey
            haloGradient.addColorStop(0.8,  'rgba(0, 0, 0, 0.7)');       // Move to translucent black
            haloGradient.addColorStop(1,    'rgba(0, 0, 0, 0.9)');       // End with a sharp, dark black edge





























            ctx.beginPath();
            ctx.arc(node.x, node.y, haloRadius, 0, 2 * Math.PI, false);
            ctx.fillStyle = haloGradient;
            ctx.fill();



          }

          // Draw the main circle (this is unchanged)
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);
          ctx.fillStyle = getNodeColor(node);
          ctx.fill();

          // Add border - highlighted border is now a crisp white
          ctx.strokeStyle = isHighlighted ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.8)";
          ctx.lineWidth = isHighlighted ? 2 : 2;


          ctx.stroke();

          // Set text alignment and color (this is unchanged)
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          if (nodeType === "case") {


            ctx.fillStyle = "#FFFFFF";
          } else {
            ctx.fillStyle = "#3468C0";
          }

          // Render text inside nodes (this is unchanged)
          const mainFontSize = 9;
          const detailFontSize = 7;
          if (nodeType === "case") {


            ctx.font = `bold ${mainFontSize}px Sans-Serif`;
            ctx.fillText(label, node.x, node.y - 12);

            ctx.font = `${detailFontSize}px Sans-Serif`;
            if (node.case_id) {
              ctx.fillText(node.case_id.toString(), node.x, node.y + 2);
            }
            if (node.risk_score) {
              ctx.fillText(node.risk_score, node.x, node.y + 12);
            }
          } else if (nodeType === "mobile") {
            ctx.font = `bold ${mainFontSize}px Sans-Serif`;
            ctx.fillText(label, node.x, node.y - 8);

            ctx.font = `${detailFontSize}px Sans-Serif`;
            if (node.mobile) {
              ctx.fillText(node.mobile, node.x, node.y + 6);
            }
          } else {
            ctx.font = `bold ${mainFontSize}px Sans-Serif`;
            ctx.fillText(label, node.x, node.y);
          }
        }}
        linkCanvasObject={(link, ctx) => {
          if (!isValidNumber(link.source.x) || !isValidNumber(link.source.y) || !isValidNumber(link.target.x) || !isValidNumber(link.target.y)) {






            return;
          }


          const dx = link.target.x - link.source.x;
          const dy = link.target.y - link.source.y;
          const length = Math.sqrt(dx * dx + dy * dy);

          if (length === 0) return;


          const unitX = dx / length;
          const unitY = dy / length;


          const targetRadius = link.target.__radius || 28;
          const padding = 2;


          const tipX = link.target.x - (targetRadius + padding) * unitX;
          const tipY = link.target.y - (targetRadius + padding) * unitY;


          const sourceRadius = link.source.__radius || 28;
          const startX = link.source.x + (sourceRadius + padding) * unitX;
          const startY = link.source.y + (sourceRadius + padding) * unitY;


          ctx.strokeStyle = "rgba(0, 0, 0, 0.6)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(tipX, tipY);
          ctx.stroke();


          const arrowLength = 6;
          const angle = Math.atan2(dy, dx);

          ctx.fillStyle = "#000000";
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          ctx.lineTo(tipX - arrowLength * Math.cos(angle - Math.PI / 6), tipY - arrowLength * Math.sin(angle - Math.PI / 6));
          ctx.lineTo(tipX - arrowLength * Math.cos(angle + Math.PI / 6), tipY - arrowLength * Math.sin(angle + Math.PI / 6));






          ctx.closePath();
          ctx.fill();
          const text = link._id ? link._id.split("/")[0].split("_").join(" ") : "";




          if (!text) return;

          const midX = (startX + tipX) / 2;
          const midY = (startY + tipY) / 2;

          ctx.save();
          ctx.font = "bold 8px Sans-Serif";
          ctx.fillStyle = "#000000";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          const textWidth = ctx.measureText(text).width;
          const labelPadding = 2;
          ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
          ctx.fillRect(midX - textWidth / 2 - labelPadding, midY - 6, textWidth + labelPadding * 2, 12);






          ctx.fillStyle = "#000000";
          ctx.fillText(text, midX, midY);
          ctx.restore();
        }}
        backgroundColor="#f8f9fa"
        cooldownTicks={100}
        cooldownTime={15000}
        onNodeHover={(node) => {
          document.body.style.cursor = node ? "pointer" : "default";
          setTooltip({
            visible: !!node,
            node: node,
            position: { x: 0, y: 0 },
          });









        }}
        onNodeClick={(node) => {
          console.log("Clicked node:", node);
        }}
        enableNodeDrag={true}
      />
      <NodeTooltip
        node={tooltip.node}
        position={tooltip.position}
        isVisible={tooltip.visible}
      />
    </>
  );
}

export default Component;