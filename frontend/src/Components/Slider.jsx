import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { styled } from '@mui/material/styles';

// Create marks without labels
const marks = [
  { value: 1 },
  { value: 2 },
  { value: 3 },
  { value: 4 },
  { value: 5 }
];

// Color mapping for different slider positions
const thumbColors = {
  1: '#CA1930', // Red
  2: '#CA5419', // Orange 
  3: '#DEAA1C', // Yellow
  4: '#34C759', // Green
  5: '#156E2D'  // Dark green
};

// Function to create a darker version of a hex color
const darkerColor = (hexColor, factor = 0.7) => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const darkerR = Math.max(0, Math.floor(r * factor));
  const darkerG = Math.max(0, Math.floor(g * factor));
  const darkerB = Math.max(0, Math.floor(b * factor));
  return `#${darkerR.toString(16).padStart(2, '0')}${darkerG.toString(16).padStart(2, '0')}${darkerB.toString(16).padStart(2, '0')}`;
};

// Helper function to convert hex color to RGBA
const hexToRgba = (hex, alpha = 1) => {
  hex = hex.replace('#', '');
  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Function to create segmented gradient based on current value
const createSegmentedGradient = (value) => {
  const segments = [];
  const totalSegments = 4; // 5 marks creates 4 segments
  
  // Calculate percentage for each mark position
  const positions = [];
  for (let i = 1; i <= 5; i++) {
    positions.push((i - 1) / 4 * 100); // Convert mark positions to percentages (0%, 25%, 50%, 75%, 100%)
  }
  
  // Add gradient segments only up to the current value
  const activeSections = Math.floor(value) - 1;
  
  // Create gradient string for each active segment
  for (let i = 0; i < activeSections; i++) {
    const startColor = thumbColors[i + 1];
    const endColor = thumbColors[i + 2];
    const startPos = positions[i];
    const endPos = positions[i + 1];
    
    segments.push(`${startColor} ${startPos}%`);
    segments.push(`${endColor} ${endPos}%`);
  }
  
  // Handle the case where the thumb is between two marks
  if (value !== Math.floor(value)) {
    const currentSection = Math.floor(value) - 1;
    const startColor = thumbColors[currentSection + 1];
    const endColor = thumbColors[currentSection + 2];
    const startPos = positions[currentSection];
    const partialEndPos = positions[currentSection] + 
                          ((value - Math.floor(value)) * 
                          (positions[currentSection + 1] - positions[currentSection]));
    
    segments.push(`${startColor} ${startPos}%`);
    segments.push(`${endColor} ${partialEndPos}%`);
  }
  
  // If no segments, return transparent gradient
  if (segments.length === 0) {
    return 'transparent';
  }
  
  return `linear-gradient(90deg, ${segments.join(', ')})`;
};

// Create a custom styled slider
const GradientSlider = styled(Slider)(({ theme, value }) => {
  const currentColor = thumbColors[value] || '#fff';
  const borderColor = darkerColor(currentColor, 0.7);
  const shadowColor = hexToRgba(currentColor, 0.3);
  const leftmostBorderColor = darkerColor('#CA1930', 0.7);
  
  // Calculate width of gradient based on value position
  const gradientWidth = `${(value - 1) / 4 * 100}%`;
  
  return {
    height: 2, // Base track height is 2px
    padding: '13px 0', // Keep padding for interaction area
    
    // This adds the custom segmented gradient overlay track
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: '50%',
      transform: 'translateY(-50%)',
      height: 6, // Gradient track height is 6px
      width: gradientWidth,
      background: createSegmentedGradient(value),
      borderRadius: 3,
      zIndex: 0,
      transition: 'none', // Ensure gradient track moves instantly
    },
    
    '& .MuiSlider-rail': {
      height: 2, // Base track height is 2px
      border: 0,
      borderRadius: 1,
      backgroundColor: '#C0C5CB', // Light gray for the rail
      opacity: 1,
    },
    
    '& .MuiSlider-track': {
      height: 2, // Hidden as we're using the ::after pseudo-element
      border: 0,
      backgroundColor: 'transparent', // Make it transparent
      transition: 'none', // Remove transition on the track
    },
    
    '& .MuiSlider-thumb': {
      height: 10,
      width: 10,
      backgroundColor: currentColor,
      border: `2px solid ${borderColor}`,
      borderRadius: '50%',
      boxShadow: `0 0 0 3px ${shadowColor}`,
      transition: 'none',
      '&:hover, &.Mui-focusVisible, &.Mui-active': {
        boxShadow: `0 0 0 3px ${shadowColor}`,
        transition: 'none',
      },
      zIndex: 2,
    },
    
    '& .MuiSlider-mark': {
      backgroundColor: '#C0C5CB',
      height: 6,
      width: 6,
      borderRadius: '50%',
      top: '50%',
      transform: 'translateY(-50%)',
      opacity: 1,
      zIndex: 1,
    },
    
    '& .MuiSlider-markActive': {
      backgroundColor: 'transparent',
      opacity: 1,
    },
    
    // Add a pseudo-element for the leftmost red dot
    '&::before': {
      content: '""',
      position: 'absolute',
      left: "-1.8%",
      top: '50%',
      transform: 'translateY(-50%)',
      width: 6,
      height: 6,
      backgroundColor: '#CA1930',
      borderRadius: '50%',
      zIndex: 2,
      border: `2px solid ${leftmostBorderColor}`,
    }
  };
});

export default function CustomGradientSlider() {
  const [value, setValue] = React.useState(4);
  
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box
  sx={{
    width: 300,
    margin: '20px',
    paddingLeft: '8px',
    position: 'relative',
    zIndex: 1, // lower than header
    overflow: 'hidden', // to clip any overflowing elements
  }}
>
  <GradientSlider
    value={value}
    onChange={handleChange}
    step={1}
    marks={marks}
    min={1}
    max={5}
    valueLabelDisplay="off"
    disableSwap
  />
</Box>

  );
}
