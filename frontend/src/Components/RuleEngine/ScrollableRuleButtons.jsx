import React, { useRef, useState, useEffect } from "react";
import { Box, IconButton } from "@mui/material"; // Import IconButton instead of Button
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

const ScrollableRuleButtons = ({
  displayedRules,
  selectedRule,
  setSelectedRule,
  width = 440,
  ruleChangeHandler,
}) => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  };

  const checkScrollability = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft <
          container.scrollWidth - container.clientWidth - 10,
      );
      // console.log(`container.scrollLeft`,container.scrollLeft)
      // console.log(`container.scrollWidth - container.clientWidth`,container.scrollWidth - container.clientWidth)
      // console.log(`container.scrollLeft < container.scrollWidth - container.clientWidth`,container.scrollLeft < container.scrollWidth - container.clientWidth)
    }
  };

  // Debounced check scrollability (keep as is)
  const debouncedCheckScrollability = debounce(checkScrollability, 150);

  // Scroll handling functions (keep as is)
  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({ left: -150, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    // // console.log(`scroll right`,container.scrollLeft)
    if (container) {
      container.scrollBy({ left: 150, behavior: "smooth" });
    }
  };

  // Function to toggle rule selection (keep as is)
  const selected_toggle_Rule = (rule) => {
    // console.log(`Rule selected: ${rule}`);
  };

  // useEffect hook (keep as is)
  useEffect(() => {
    checkScrollability();

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", debouncedCheckScrollability);
      window.addEventListener("resize", debouncedCheckScrollability);

      const timeoutId = setTimeout(checkScrollability, 100);

      return () => {
        container.removeEventListener("scroll", debouncedCheckScrollability);
        window.removeEventListener("resize", debouncedCheckScrollability);
        clearTimeout(timeoutId);
      };
    }
  }, [displayedRules, width]); // Also check scrollability if width changes

  const iconButtonSx = (isEnabled) => ({
    width: "26px", // Set fixed width
    height: "26px", // Set fixed height
    padding: 0, // Remove padding to allow icon to fill space
    borderRadius: 0, // <--- ADD THIS LINE TO MAKE IT SQUARE
    backgroundColor: isEnabled ? "#e6ffea" : "grey",
    "&:hover": {
      // Only apply hover if enabled
      backgroundColor: isEnabled ? "#d4ffd9" : "grey",
    },
    "&.Mui-disabled": {
      // Explicit styles for disabled state
      backgroundColor: "grey",
      opacity: 0.5,
      // Prevent hover effect when disabled
      "&:hover": {
        backgroundColor: "grey",
      },
      color: "black",
    },
    borderRadius: "5px",
    padding: "4px",
  });

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        gap: "20px", // Keep the gap between arrows and content
      }}
    >
      {/* Left arrow - Use IconButton */}
      <IconButton
        onClick={scrollLeft}
        disabled={!canScrollLeft}
        sx={iconButtonSx(canScrollLeft)} // Apply shared styles
        aria-label="Scroll Left" // Accessibility best practice
      >
        {/* Ensure both icons have fontSize large */}
        <KeyboardArrowLeftIcon fontSize="large" />
      </IconButton>

      {/* Parent div - fixed width container (keep as is) */}
      <Box
        sx={{
          width: `${width}px`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Scrollable inner div (keep as is) */}
        <Box
          ref={scrollContainerRef}
          sx={{
            display: "flex",
            overflowX: "auto",
            overflowY: "hidden",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            whiteSpace: "nowrap",
            gap: "10px",
          }}
        >
          {displayedRules.map((rule, index) => (
            <button
              key={index}
              style={{
                cursor: "pointer", // Add pointer cursor
                background: "none", // Remove default button background
                padding: "8px 4px", // Add some padding for click area, adjust as needed
                fontSize: "16px",
                border: "none",
                borderBottom:
                  selectedRule === rule
                    ? "2px solid #11AF22"
                    : "2px solid transparent", // Keep space even when not selected
                color: selectedRule === rule ? "black" : "darkgrey",
                width: "fit-content",
                flexShrink: 0, // Prevent buttons from shrinking
              }}
              onClick={() => ruleChangeHandler(rule)}
            >
              {rule}
            </button>
          ))}
        </Box>
      </Box>

      {/* Right arrow - Use IconButton */}
      <IconButton
        onClick={scrollRight}
        disabled={!canScrollRight}
        sx={iconButtonSx(canScrollRight)} // Apply shared styles
        aria-label="Scroll Right" // Accessibility best practice
      >
        <KeyboardArrowRightIcon fontSize="large" />
      </IconButton>
    </Box>
  );
};

export default ScrollableRuleButtons;
