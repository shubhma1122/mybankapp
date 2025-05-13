// import React, { useState } from 'react';
// import Box from '@mui/material/Box';
// import Slider from '@mui/material/Slider';
// import { styled } from '@mui/material/styles';

// // Create marks with labels
// const marks = [
//   { value: 1, label: 'OFF' },
//   { value: 2, label: 'LOW' },
//   { value: 3, label: 'MID' },
//   { value: 4, label: 'HIGH' },
//   { value: 5, label: 'MAX' }
// ];

// // Color mapping for different slider positions
// const thumbColors = {
//   1: '#CA1930',
//   2: '#CA5419',
//   3: '#DEAA1C',
//   4: '#91D14D',
//   5: '#01AE4D'
// };

// // Label colors
// const labelColors = {
//   1: '#CA1930',
//   2: '#CA5419',
//   3: '#DEAA1B',
//   4: '#91D14D',
//   5: '#01AE4D'
// };

// const darkerColor = (hexColor, factor = 0.7) => {
//   const hex = hexColor.replace('#', '');
//   const r = parseInt(hex.substring(0, 2), 16);
//   const g = parseInt(hex.substring(2, 4), 16);
//   const b = parseInt(hex.substring(4, 6), 16);
//   const dr = Math.max(0, Math.floor(r * factor));
//   const dg = Math.max(0, Math.floor(g * factor));
//   const db = Math.max(0, Math.floor(b * factor));
//   return `#${dr.toString(16).padStart(2, '0')}${dg
//     .toString(16)
//     .padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
// };

// const hexToRgba = (hex, alpha = 1) => {
//   const cleanHex = hex.replace('#', '');
//   const bigint = parseInt(cleanHex, 16);
//   const r = (bigint >> 16) & 255;
//   const g = (bigint >> 8) & 255;
//   const b = bigint & 255;
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };

// // Map slider index ↔ weight value
// const getValueForButton = (buttonNumber) => {
//   const valueMap = { 1: 0, 2: 25, 3: 50, 4: 75, 5: 100 };
//   return valueMap[buttonNumber] ?? 0;
// };

// const getIndexValueFromWeight = (weight) => {
//   const idxMap = { 0: 1, 25: 2, 50: 3, 75: 4, 100: 5 };
//   return idxMap[weight] ?? 1;
// };

// // Styled slider with conditional label visibility
// const SolidColorSlider = styled(Slider, {
//   shouldForwardProp: (prop) => prop !== 'direction'
// })(({ value, direction }) => {
//   const currentColor = thumbColors[value] || '#fff';
//   const borderColor = darkerColor(currentColor);
//   const shadowColor = hexToRgba(currentColor, 0.3);

//   const trackTransition =
//     direction === 'backward'
//       ? 'width 150ms cubic-bezier(0.4,0,0.2,1) 80ms'
//       : 'width 225ms cubic-bezier(0.4,0,0.2,1)';
//   const thumbTransition =
//     direction === 'backward'
//       ? 'left 150ms cubic-bezier(0.4,0,0.2,1) 80ms'
//       : 'left 225ms cubic-bezier(0.4,0,0.2,1)';

//   return {
//     height: 6,
//     padding: '13px 0',
//     marginBottom: '10px',
//     '& .MuiSlider-rail': {
//       height: 1,
//       borderRadius: 0,
//       backgroundColor: '#C0C5CB',
//       top: '50%',
//       transform: 'translateY(-50%)'
//     },
//     '& .MuiSlider-track': {
//       height: 6,
//       borderRadius: 3,
//       backgroundColor: currentColor,
//       top: '50%',
//       transform: 'translateY(-50%)',
//       transition: trackTransition
//     },
//     '& .MuiSlider-thumb': {
//       height: 14,
//       width: 14,
//       backgroundColor: currentColor,
//       border: `2px solid ${borderColor}`,
//       boxShadow: `0 0 0 3px ${shadowColor}`,
//       transition: `background-color 0ms,border-color 0ms,box-shadow 0ms,${thumbTransition}`,
//       '&:hover, &.Mui-focusVisible, &.Mui-active': {
//         boxShadow: `0 0 0 3px ${shadowColor}`
//       }
//     },
//     '& .MuiSlider-mark': {
//       backgroundColor: '#C0C5CB',
//       height: 6,
//       width: 6,
//       borderRadius: '50%',
//       top: '50%',
//       transform: 'translateY(-50%)'
//     },
//     '& .MuiSlider-markActive': {
//       backgroundColor: currentColor
//     },
//     // Hide all mark labels by default
//     '& .MuiSlider-markLabel': {
//       fontSize: '12px',
//       fontWeight: 'bold',
//       fontStyle: 'italic',
//       top: '28px',
//       transform: 'translateX(-50%)',
//       opacity: 0, // Hide all labels by default
//       transition: 'opacity 300ms',
//       '&[data-index="0"]': { color: labelColors[1] },
//       '&[data-index="1"]': { color: labelColors[2] },
//       '&[data-index="2"]': { color: labelColors[3] },
//       '&[data-index="3"]': { color: labelColors[4] },
//       '&[data-index="4"]': { color: labelColors[5] }
//     },
//     // Show only the label that corresponds to the current value
//     [`& .MuiSlider-markLabel[data-index="${value - 1}"]`]: {
//       opacity: 1 // Show only the active label
//     }
//   };
// });

// export default function CustomSolidColorSlider({
//   width = 316,
//   initialWt = 50,
//   onChangeHandler,
//   ruleObj = { isBlocker: true }
// }) {
//   const getInitialIndex = () => {
//     if(ruleObj.isBlocker === true) {
//       return {activeButton: 5, value: 100};
//     }
//     return {
//       activeButton: getIndexValueFromWeight(initialWt),
//       value: initialWt,
//     };
//   };

//   const [sliderValue, setSliderValue] = useState(getInitialIndex().activeButton);
//   const [direction, setDirection] = useState('none');
//   const prevRef = React.useRef(sliderValue);

//   const handleChange = (e, newIdx) => {
//     const dir = newIdx > prevRef.current ? 'forward' : 'backward';
//     setDirection(dir);
//     setSliderValue(newIdx);
//     prevRef.current = newIdx;

//     const newWeight = getValueForButton(newIdx);

//     // Update localStorage
//     const RuleDataInLC = JSON.parse(localStorage.getItem('RuleData')) || [];
//     const updatedRuleData = RuleDataInLC.map(r =>
//       r.id === ruleObj.id ? { ...r, weightage: newWeight } : r
//     );
//     localStorage.setItem('RuleData', JSON.stringify(updatedRuleData));

//     // Notify parent
//     onChangeHandler(updatedRuleData);
//   };

//   return (
//     <Box
//       sx={{
//         width,
//         marginBlock: '0px',
//         padding: '0 8px',
//         position: 'relative'
//       }}
//     >
//       <SolidColorSlider
//         value={sliderValue}
//         onChange={handleChange}
//         direction={direction}
//         step={1}
//         marks={marks}
//         min={1}
//         max={5}
//         disableSwap
//         valueLabelDisplay="off"
//         disabled={ruleObj.isBlocker}
//       />
//     </Box>
//   );
// }
import React, { useState, useEffect, useMemo, useRef } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { styled } from '@mui/material/styles';

// Create marks with labels
const marks = [
  { value: 1, label: 'OFF' },
  { value: 2, label: 'LOW' },
  { value: 3, label: 'MID' },
  { value: 4, label: 'HIGH' },
  { value: 5, label: 'MAX' }
];

// Color mapping for different slider positions
const thumbColors = {
  1: '#CA1930',
  2: '#CA5419',
  3: '#DEAA1C',
  4: '#91D14D',
  5: '#01AE4D'
};

// Label colors
const labelColors = {
  1: '#CA1930',
  2: '#CA5419',
  3: '#DEAA1B',
  4: '#91D14D',
  5: '#01AE4D'
};

const darkerColor = (hexColor, factor = 0.7) => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const dr = Math.max(0, Math.floor(r * factor));
  const dg = Math.max(0, Math.floor(g * factor));
  const db = Math.max(0, Math.floor(b * factor));
  return `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
};

const hexToRgba = (hex, alpha = 1) => {
  const cleanHex = hex.replace('#', '');
  const bigint = parseInt(cleanHex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Map slider index ↔ weight value
const getValueForButton = (buttonNumber) => {
  const valueMap = { 1: 0, 2: 25, 3: 50, 4: 75, 5: 100 };
  return valueMap[buttonNumber] ?? 0;
};

const getIndexValueFromWeight = (weight) => {
  const idxMap = { 0: 1, 25: 2, 50: 3, 75: 4, 100: 5 };
  return idxMap[weight] ?? 1;
};

// Styled slider with conditional label visibility and reduced height
const SolidColorSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'direction'
})(({ value, direction }) => {
  const currentColor = thumbColors[value] || '#fff';
  const borderColor = darkerColor(currentColor);
  const shadowColor = "#ffffff";

  const trackTransition =
    direction === 'backward'
      ? 'width 150ms cubic-bezier(0.4,0,0.2,1) 80ms'
      : 'width 225ms cubic-bezier(0.4,0,0.2,1)';
  const thumbTransition =
    direction === 'backward'
      ? 'left 150ms cubic-bezier(0.4,0,0.2,1) 80ms'
      : 'left 225ms cubic-bezier(0.4,0,0.2,1)';

  return {
    height: 4,
    padding: '8px 0',
    marginBottom: '0px',
    '&.MuiSlider-root': {
      outline: 'none !important',
      '&:focus': {
        outline: 'none !important',
      },
      '&:focus-visible': {
        outline: 'none !important',
      },
    },
    '& .MuiSlider-rail': {
      height: 1,
      borderRadius: 0,
      backgroundColor: '#C0C5CB',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    '& .MuiSlider-track': {
      height: 3,
      borderRadius: 2,
      backgroundColor: currentColor,
      top: '50%',
      transform: 'translateY(-50%)',
      transition: trackTransition,
      border:"none"
    },
    '& .MuiSlider-thumb': {
      height: 10,
      width: 10,
      backgroundColor: currentColor,
      border: `1.5px solid ${borderColor}`,
      boxShadow: `0 0 0 2px ${shadowColor}`,
      transition: `background-color 0ms,border-color 0ms,box-shadow 0ms,${thumbTransition}`,
      // Remove all outlines and blue borders
      outline: 'none !important',
      '&:hover, &.Mui-focusVisible, &.Mui-active': {
        boxShadow: `0 0 0 2px ${shadowColor}`,
        outline: 'none !important'
      },
      '&.Mui-focusVisible': {
        outline: 'none !important',
        boxShadow: `0 0 0 2px ${shadowColor}`,
        border: `1.5px solid ${borderColor}`,
      },
      '&:focus': {
        outline: 'none !important',
      },
      '&:focus-visible': {
        outline: 'none !important',
        boxShadow: `0 0 0 2px ${shadowColor}`,
        border: `1.5px solid ${borderColor}`,
      }
    },
    '& .MuiSlider-mark': {
      backgroundColor: '#C0C5CB',
      height: 4,
      width: 4,
      borderRadius: '50%',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    '& .MuiSlider-markActive': {
      backgroundColor: currentColor
    },
    '& .MuiSlider-markLabel': {
      fontSize: '10px', 
      fontWeight: 'bold',
      fontStyle: 'italic',
      top: '18px',
      transform: 'translateX(-50%)',
      opacity: 0,
      transition: 'opacity 300ms',
      '&[data-index="0"]': { color: labelColors[1] },
      '&[data-index="1"]': { color: labelColors[2] },
      '&[data-index="2"]': { color: labelColors[3] },
      '&[data-index="3"]': { color: labelColors[4] },
      '&[data-index="4"]': { color: labelColors[5] }
    },
    [`& .MuiSlider-markLabel[data-index="${value - 1}"]`]: {
      opacity: 1
    }
  };
});

export default function CustomSolidColorSlider({
  width = 316,
  initialWt = 50,
  onChangeHandler,
  ruleObj = { isBlocker: true }
}) {
  const computedValue = useMemo(() => {
    if (ruleObj.isBlocker === true) {
      return 5;
    }
    return getIndexValueFromWeight(initialWt);
  }, [ruleObj.isBlocker, initialWt]);

  const [sliderValue, setSliderValue] = useState(computedValue);
  const [direction, setDirection] = useState('none');
  const prevRef = useRef(sliderValue);

  useEffect(() => {
    if (ruleObj.isBlocker === true) {
      setSliderValue(5);
    } else {
      setSliderValue(getIndexValueFromWeight(initialWt));
    }
  }, [ruleObj.isBlocker, initialWt]);

  const handleChange = (e, newIdx) => {
    const dir = newIdx > prevRef.current ? 'forward' : 'backward';
    setDirection(dir);
    setSliderValue(newIdx);
    prevRef.current = newIdx;

    const newWeight = getValueForButton(newIdx);
   

    const RuleDataInLC = JSON.parse(localStorage.getItem('RuleData')) || [];
    const updatedRuleData = RuleDataInLC.map(r =>
      r.id === ruleObj.id ? { ...r, weightage: newWeight } : r
    );
    localStorage.setItem('RuleData', JSON.stringify(updatedRuleData));
    onChangeHandler(updatedRuleData);
  };

  return (
    <Box
      sx={{
        width,
        marginBlock: '0px',
        padding: '0 8px',
        position: 'relative',
        // Add global styles to remove focus outlines
        '& *:focus': {
          outline: 'none !important'
        },
        '& *:focus-visible': {
          outline: 'none !important'
        }
      }}
    >
      <SolidColorSlider
        value={sliderValue}
        onChange={handleChange}
        direction={direction}
        step={1}
        marks={marks}
        min={1}
        max={5}
        disableSwap
        valueLabelDisplay="off"
        disabled={ruleObj.isBlocker}
        sx={{
          // Additional styles to ensure no outline
          '& .MuiSlider-thumb': {
            outline: 'none !important',
          },
          transform:"translateY(-20%)"
        }}
      />
    </Box>
  );
}
