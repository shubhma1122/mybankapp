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
      <Box sx={{ mb: 0.5 , }}>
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
  );
};

export default WeightageLabels;
