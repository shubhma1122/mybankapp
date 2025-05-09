import React from 'react';
import { Box, Typography } from '@mui/material';

const WeightageLabels = () => {
  const labelDetails = [
    { text: "OFF", color: "#CA1930" }, // Red
    { text: "LOW", color: "#CA5419" }, // Orange (Adjusted from request based on visual context)
    { text: "MID", color: "#DEAA1C" }, // Yellow
    { text: "HIGH", color: "#34C759" }, // Green
    { text: "MAX", color: "#156E2D" }  // Dark Green
  ];

  return (
    <Box
      sx={{
        width: '316px', // Total width of the component
        marginInline: 'auto', // Center the component horizontally
        display: 'flex',
        paddingTop:"12px",
        flexDirection: 'column', // Stack children vertically
        // Add some margin below if needed, e.g., mb: 1
      }}
    >
      {/* First Child Div: Title */}
      <Box sx={{ mb: 0.5 }}> {/* Add some margin below the title */}
        <Typography
          variant="body1" // Adjust variant if needed, body1 is often around 16px, use sx for exact size
          sx={{
            fontSize: '16px', // Specific font size for "Weightage"
            fontWeight: 'bold', // Medium weight often looks good for titles
            color: '#000000', // Assuming black text color, adjust if needed
            textAlign: 'left', // Align title to the left
            
          }}
        >
          Weightage
        </Typography>
      </Box>

      {/* Second Child Div: Labels */}
      {/* <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between', // Distribute labels evenly
          alignItems: 'center', // Align items vertically if needed
          width: '100%', // Ensure it takes the full width of the parent (316px)
        }}
      >
        {labelDetails.map((label, index) => (
          <Typography
            key={index}
            variant="caption" // Caption is often small, sx overrides size anyway
            sx={{
              fontSize: '10px', // Specific font size for labels
              color: label.color, // Apply specific color
              fontWeight: '500', // Adjust weight as needed
              textAlign: 'center', // Center text under potential slider marks
              // Add width or flex properties if specific alignment is needed
              // e.g., width: '56px' if aligning with the buttons from previous example
              minWidth: '30px', // Give some minimum width to prevent cramping
            }}
          >
            {label.text}
          </Typography>
        ))}
      </Box> */}
    </Box>
  );
};

export default WeightageLabels;
