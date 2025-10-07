import React, { useState, useEffect, useRef, useCallback } from "react";
import throttle from "lodash/throttle";
import rightArrow from "../../../Assests/rightArrow.svg";
import leftArrow from "../../../Assests/leftArrow.svg";
import useWindow from "../../../customHooks/useWindow";
const TabsComponent = ({
  parentRef,
  setSelectedTab,
  tabs = [],
  selectedTab = "All Rules",
}) => {
  // State variables
  const [tabWidth, setTabWidth] = useState(0); // W_btn
  const [containerWidth, setContainerWidth] = useState(0); // W_b
  const [maxVisibleTabs, setMaxVisibleTabs] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const [needsArrowState, setNeedsArrowState] = useState(false);
  const xy = useWindow();
  //  xy.x -> window.innerWidth
  //  xy.x -> window.innerHeight
  //   const [activeTab, setActiveTab] = useState(tabs[0] || '');
  // Refs
  const tabsContainerRef = useRef(null);
  const resizeObserverRef = useRef(null);

  // Calculate width of the longest string using Canvas API
  useEffect(() => {
    if (!tabs || tabs.length === 0) return;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    context.font = "16px Mulish";

    let maxWidth = 0;
    tabs.forEach((tab) => {
      const metrics = context.measureText(tab);
      maxWidth = Math.max(maxWidth, metrics.width);
    });

    const calculatedTabWidth = Math.ceil(maxWidth) + 14; // Add 14px padding
    setTabWidth(calculatedTabWidth);
  }, [tabs]);

  // Update dimensions function
  const updateDimensions = () => {
    if (parentRef.current) {
      const parentWidth = parentRef.current.offsetWidth;
      setContainerWidth(parentWidth);
      // console.log(`parentWidth`,parentWidth);
      // if(!needsArrowState && tabWidth*tab)
      // {
      //   // TabFItFunction();
      // }
    }
  };

  const throttledUpdateDimensions = useCallback(
    throttle(updateDimensions, 500, { leading: true, trailing: false }),
    [],
  );

  // Monitor parent width changes and window resize
  useEffect(() => {
    if (!parentRef || !parentRef.current) return;

    // Initial update
    updateDimensions();

    // Set up ResizeObserver
    resizeObserverRef.current = new ResizeObserver(updateDimensions);
    resizeObserverRef.current.observe(parentRef.current);

    // Add window resize listener as a fallback
    window.addEventListener("resize", throttledUpdateDimensions);

    return () => {
      if (resizeObserverRef.current && parentRef.current) {
        resizeObserverRef.current.unobserve(parentRef.current);
      }
      window.removeEventListener("resize", throttledUpdateDimensions);
    };
  }, [parentRef]);

  function TabFItFunction() {
    const potentialVisibleTabs = Math.floor(containerWidth / tabWidth);
    const needsArrows = tabs.length > potentialVisibleTabs;
    setNeedsArrowState(needsArrows);
    // console.log(`needsArrows`, needsArrows);

    // Total width minus the space for buttons and gaps if needed
    const availableWidth = containerWidth - (needsArrows ? 132 : 0);
    const tabsFit = Math.floor(availableWidth / tabWidth);

    setMaxVisibleTabs(tabsFit);

    // Show/hide arrows based on if all tabs fit
    const allTabsFit = tabs.length <= tabsFit;
    setShowLeftArrow(!allTabsFit);
    setShowRightArrow(!allTabsFit);

    // Force check of scroll position to update arrow visibility
    if (tabsContainerRef.current) {
      checkScrollPosition();
    }
  }

  // Calculate how many tabs can fit
  useEffect(() => {
    if (tabWidth <= 0 || containerWidth <= 0) return;

    TabFItFunction();
  }, [containerWidth, tabWidth, tabs.length]);

  // Monitor scroll position to update arrow visibility
  const checkScrollPosition = () => {
    if (!tabsContainerRef.current || tabs.length <= maxVisibleTabs) return;

    const { scrollLeft, scrollWidth, clientWidth } = tabsContainerRef.current;

    // Hide left arrow when scrolled to start
    setShowLeftArrow(scrollLeft > 0);

    // Hide right arrow when scrolled to end (with small tolerance)
    const isAtEnd = Math.abs(scrollWidth - clientWidth - scrollLeft) <= 10;
    setShowRightArrow(!isAtEnd);
  };

  const throttledCheckScrollPosition = useCallback(
    throttle(checkScrollPosition, 500, { leading: true, trailing: false }),
    [],
  );

  useEffect(() => {
    if (!tabsContainerRef.current || tabs.length <= maxVisibleTabs) return;

    const tabsContainer = tabsContainerRef.current;
    tabsContainer.addEventListener("scroll", checkScrollPosition);

    // Initial check
    checkScrollPosition();

    return () => {
      tabsContainer.removeEventListener("scroll", checkScrollPosition);
    };
  }, [maxVisibleTabs, tabs.length]);

  // Handle click on right arrow
  // Handle click on right arrow
  const handleRightArrowClick = () => {
    if (!tabsContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = tabsContainerRef.current;
    const remainingScroll = scrollWidth - clientWidth - scrollLeft;

    // Fix for edge case: when only 1 tab is visible, ensure we scroll by at least 1 tab width
    const scrollAmount =
      maxVisibleTabs <= 1 ? tabWidth : tabWidth * (maxVisibleTabs - 1);

    if (remainingScroll > scrollAmount) {
      // Scroll by calculated amount
      tabsContainerRef.current.scrollLeft += scrollAmount;
    } else {
      // Scroll by just what's left
      tabsContainerRef.current.scrollLeft += remainingScroll;
    }
  };

  // Handle click on left arrow
  const handleLeftArrowClick = () => {
    if (!tabsContainerRef.current) return;

    const { scrollLeft, clientWidth } = tabsContainerRef.current;

    // Fix for edge case: when only 1 tab is visible, ensure we scroll by at least 1 tab width
    const scrollAmount =
      maxVisibleTabs <= 1 ? tabWidth : tabWidth * (maxVisibleTabs - 1);

    if (scrollLeft > scrollAmount) {
      // Scroll by calculated amount
      tabsContainerRef.current.scrollLeft -= scrollAmount;
    } else {
      // Scroll back to start
      tabsContainerRef.current.scrollLeft = 0;
    }
  };

  // Handle tab click
  const handleTabClick = (tab) => {
    // setActiveTab(tab);
    setSelectedTab(tab);
  };

  // Force recalculate on first render and when tab width changes
  useEffect(() => {
    updateDimensions();
  }, [tabWidth]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "6px",
        width: "100%",
      }}
    >
      {/* Left arrow button - always in DOM */}
      {needsArrowState && (
        <button
          onClick={handleLeftArrowClick}
          style={{
            width: "35px",
            display: "flex",
            justifyContent: "center",
            cursor: "pointer",
            alignItems: "center",
            visibility: showLeftArrow ? "visible" : "hidden",
            opacity: showLeftArrow ? 1 : 0,
            pointerEvents: showLeftArrow ? "auto" : "none",
            backgroundColor: "#D5E5FE",
            borderRadius: "5px",
            border: "none",
          }}
        >
          <img style={{ width: "100%" }} src={leftArrow} />
        </button>
      )}
      <div
        id="horizontalTabComponenents"
        ref={tabsContainerRef}
        style={{
          display: "flex",
          flexGrow: tabs.length <= maxVisibleTabs ? 1 : 0,
          width:
            tabs.length <= maxVisibleTabs
              ? "auto"
              : `${tabWidth * maxVisibleTabs}px`,
          overflowX: "auto",
          scrollBehavior: "smooth",
          msOverflowStyle: "none", // Hide scrollbar in IE/Edge
          scrollbarWidth: "none", // Hide scrollbar in Firefox
        }}
      >
        <style>
          {`
            #horizontalTabComponenents::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => handleTabClick(tab)}
            style={{
              minWidth: `${tabWidth}px`,
              backgroundColor: "transparent",
              padding: "3px 7px",
              border: "none",
              color: selectedTab === tab ? "#01AE4D" : "",
              borderBottom: selectedTab === tab ? "3px solid #01AE4D" : "white",
              cursor: "pointer",
              whiteSpace: "nowrap",
              textAlign: "center",
              fontFamily: "Mulish",
              fontSize: "16px",
            }}
          >
            {tab.slice(0, 1).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Right arrow button - always in DOM */}
      {needsArrowState && (
        <button
          onClick={handleRightArrowClick}
          style={{
            cursor: "pointer",
            width: "35px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            visibility: showRightArrow ? "visible" : "hidden",
            opacity: showRightArrow ? 1 : 0,
            pointerEvents: showRightArrow ? "auto" : "none",
            backgroundColor: "#D5E5FE",
            borderRadius: "5px",
            border: "none",
          }}
        >
          <img style={{ width: "100%" }} src={rightArrow} />
        </button>
      )}
    </div>
  );
};

export default TabsComponent;
