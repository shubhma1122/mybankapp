import React, { useState, useLayoutEffect, useMemo, forwardRef } from "react";
import {
  Button,
  Box,
  Popover,
  TextField,
  InputAdornment,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

// ─────────────────────────────────────────────────────────────────────────────
// Helper to measure text width in px for a given font (caches one canvas)
function measureTextWidth(text, font) {
  const canvas =
    measureTextWidth.canvas ||
    (measureTextWidth.canvas = document.createElement("canvas"));
  const ctx = canvas.getContext("2d");
  ctx.font = font;
  return ctx.measureText(text).width;
}

// ─────────────────────────────────────────────────────────────────────────────
// MUI DropDownMenu for overflow tabs
function DropDownMenu({ items, onSelect, selectedRule }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [query, setQuery] = useState("");

  const open = Boolean(anchorEl);
  const filtered = useMemo(
    () =>
      items.filter((t) =>
        t?.toLowerCase().includes(query?.trim()?.toLowerCase()),
      ),
    [items, query],
  );

  console.log(`===========>`, items.includes(selectedRule));

  return (
    <>
      <Button
        // disableRipple
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          fontSize: "14px",
          fontWeight: 700,
          padding: "5px 20px",
          textTransform: "none",
          border: "1px solid #ccc",
          borderRadius: "5px",
          minWidth: "auto",
          color: "#000",
          borderBottom: items.includes(selectedRule) ? "3px solid #364372" : "",
        }}
      >
        {items.length} more…
      </Button>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: {
            width: 240,
            maxHeight: 300,
            p: 1,
            borderRadius: 1,
          },
        }}
      >
        {/* Search field */}
        <Box px={1} pb={1}>
          <TextField
            size="small"
            fullWidth
            placeholder="Search…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* List */}
        <Box
          sx={{
            maxHeight: 220,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          {filtered.length > 0 ? (
            filtered.map((tab) => (
              <Typography
                key={tab}
                onClick={() => {
                  onSelect(tab);
                  setAnchorEl(null);
                }}
                sx={{
                  px: 1,
                  py: 0.5,
                  fontSize: "14px",
                  cursor: "pointer",
                  borderRadius: 1,
                  "&:hover": { backgroundColor: "#f0f0f0" },
                  borderBottom: tab === selectedRule ? "3px solid #364372" : "",
                }}
              >
                {tab}
              </Typography>
            ))
          ) : (
            <Typography sx={{ px: 1, py: 0.5 }}>No results</Typography>
          )}
        </Box>
      </Popover>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main: OverflowTabs
// Props:
//   items       - array of strings
//   containerRef- a ref attached to the parent <div>
const OverflowTabs = forwardRef(
  (
    {
      items,
      selectedRule,
      setSelectedRule,
      selected_toggle_Rule,
      ruleChangeHandler,
    },
    containerRef,
  ) => {
    // console.log(`items`,items)
    // console.log(`selectedRule`,selectedRule)
    // console.log(`setSelectedRule`,setSelectedRule)
    // console.log(`selected_toggle_Rule`,selected_toggle_Rule)
    // console.log(`ruleChangeHandler`,ruleChangeHandler)
    // const items=items;

    const FONT = "14px Arial";
    const PAD_INLINE = 40; // 20px left + 20px right
    const MORE_BTN_SPACE = 100; // reserve px for “X more…” button

    const [width, setWidth] = useState(0);
    const [visible, setVisible] = useState([]);
    const [hidden, setHidden] = useState(items);

    // 1) Observe width changes on the container
    useLayoutEffect(() => {
      if (!containerRef.current) return;
      const ro = new ResizeObserver((entries) => {
        for (let ent of entries) {
          setWidth(ent.contentRect.width);
        }
      });
      ro.observe(containerRef.current);
      return () => ro.disconnect();
    }, [containerRef]);

    // 2) Recompute visible/hidden whenever items or width change
    useLayoutEffect(() => {
      if (width <= 0) return;

      const wds = items.map((t) => measureTextWidth(t, FONT) + PAD_INLINE);
      let used = 0,
        i = 0;
      for (; i < wds.length; i++) {
        if (used + wds[i] + MORE_BTN_SPACE > width) break;
        used += wds[i];
      }

      setVisible(items.slice(0, i));
      setHidden(items.slice(i));
    }, [items, width]);

    // unified click handler
    const handleSelect = (tab) => {
      if (setSelectedRule) setSelectedRule(tab);
      if (selected_toggle_Rule) selected_toggle_Rule(tab);
      if (ruleChangeHandler) ruleChangeHandler(tab);
    };

    // 3) Render flex row of visible tabs + overflow
    return (
      <Box
        ref={containerRef}
        sx={{ display: "flex", alignItems: "center", overflow: "hidden" }}
      >
        {visible.map((tab) => {
          const isSel = tab === selectedRule;
          return (
            <Button
              key={tab}
              disableRipple
              onClick={() => handleSelect(tab)}
              sx={{
                color: isSel ? "#364372" : "#B5B7B9",
                borderBottom: isSel ? "3px solid #364372" : "",
                fontSize: "14px",
                fontWeight: isSel ? 700 : 400,
                px: 2,
                py: 0.5,
                textTransform: "none",
                borderRadius: "5px",
                mr: 0.5,
                whiteSpace: "nowrap",
              }}
            >
              {tab}
            </Button>
          );
        })}

        {hidden.length > 0 && (
          <DropDownMenu
            items={hidden}
            selectedRule={selectedRule}
            onSelect={handleSelect}
          />
        )}
      </Box>
    );
  },
);

export default OverflowTabs;
