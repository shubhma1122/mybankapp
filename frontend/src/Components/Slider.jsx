// import React from 'react';
// import Box from '@mui/material/Box';
// import Slider from '@mui/material/Slider';
// import { styled } from '@mui/material/styles';

// // Create marks without labels
// const marks = [
//   { value: 1 },
//   { value: 2 },
//   { value: 3 },
//   { value: 4 },
//   { value: 5 }
// ];

// // Color mapping for different slider positions
// const thumbColors = {
//   1: '#CA1930', // Red
//   2: '#CA5419', // Orange 
//   3: '#DEAA1C', // Yellow
//   4: '#34C759', // Green
//   5: '#156E2D'  // Dark green
// };

// // Function to create a darker version of a hex color
// const darkerColor = (hexColor, factor = 0.7) => {
//   const hex = hexColor.replace('#', '');
//   const r = parseInt(hex.substring(0, 2), 16);
//   const g = parseInt(hex.substring(2, 4), 16);
//   const b = parseInt(hex.substring(4, 6), 16);
//   const darkerR = Math.max(0, Math.floor(r * factor));
//   const darkerG = Math.max(0, Math.floor(g * factor));
//   const darkerB = Math.max(0, Math.floor(b * factor));
//   return `#${darkerR.toString(16).padStart(2, '0')}${darkerG
//     .toString(16)
//     .padStart(2, '0')}${darkerB.toString(16).padStart(2, '0')}`;
// };

// // Helper function to convert hex color to RGBA
// const hexToRgba = (hex, alpha = 1) => {
//   const cleanHex = hex.replace('#', '');
//   const bigint = parseInt(cleanHex, 16);
//   const r = (bigint >> 16) & 255;
//   const g = (bigint >> 8) & 255;
//   const b = bigint & 255;
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };

// // Custom styled slider with direction‐based transitions
// const SolidColorSlider = styled(Slider, {
//   shouldForwardProp: (prop) => prop !== 'direction'
// })(({ value, direction }) => {
//   const currentColor = thumbColors[value] || '#fff';
//   const borderColor = darkerColor(currentColor, 0.7);
//   const shadowColor = hexToRgba(currentColor, 0.3);

//   // Different timing based on direction
//   const trackTransition =
//     direction === 'backward'
//       ? 'width 150ms cubic-bezier(0.4, 0, 0.2, 1) 80ms'
//       : 'width 225ms cubic-bezier(0.4, 0, 0.2, 1)';
//   const thumbTransition =
//     direction === 'backward'
//       ? 'left 150ms cubic-bezier(0.4, 0, 0.2, 1) 80ms'
//       : 'left 225ms cubic-bezier(0.4, 0, 0.2, 1)';

//   return {
//     height: 6,
//     padding: '13px 0',
//     '& .MuiSlider-rail': {
//       height: 1,
//       borderRadius: 0,
//       backgroundColor: '#C0C5CB',
//       opacity: 1,
//       top: '50%',
//       transform: 'translateY(-50%)'
//     },
//     '& .MuiSlider-track': {
//       height: 6,
//       borderRadius: 3,
//       backgroundColor: currentColor,
//       top: '50%',
//       transform: 'translateY(-50%)',
//       zIndex: 2,
//       transition: trackTransition
//     },
//     '& .MuiSlider-thumb': {
//       height: 14,
//       width: 14,
//       backgroundColor: currentColor,
//       border: `2px solid ${borderColor}`,
//       borderRadius: '50%',
//       boxShadow: `0 0 0 3px ${shadowColor}`,
//       transition: `background-color 0ms, border-color 0ms, box-shadow 0ms, ${thumbTransition}`,
//       '&:hover, &.Mui-focusVisible, &.Mui-active': {
//         boxShadow: `0 0 0 3px ${shadowColor}`
//       },
//       zIndex: 3
//     },
//     '& .MuiSlider-mark': {
//       backgroundColor: '#C0C5CB',
//       height: 6,
//       width: 6,
//       borderRadius: '50%',
//       top: '50%',
//       transform: 'translateY(-50%)',
//       opacity: 1,
//       zIndex: 1,
//       transition: 'background-color 0ms'
//     },
//     '& .MuiSlider-markActive': {
//       backgroundColor: currentColor,
//       opacity: 0,
//       transition: 'background-color 0ms'
//     }
//   };
// });

// // Main component with dynamic width prop
// export default function CustomSolidColorSlider({ width = 316 }) {
//   const [value, setValue] = React.useState(3);
//   const [direction, setDirection] = React.useState('none');
//   const prevValueRef = React.useRef(3);

//   const handleChange = (event, newValue) => {
//     if (newValue > prevValueRef.current) {
//       setDirection('forward');
//     } else if (newValue < prevValueRef.current) {
//       setDirection('backward');
//     }
//     prevValueRef.current = newValue;
//     setValue(newValue);
//   };

//   return (
//     <Box
//       sx={{
//         width: width,        // dynamic width in px
//         marginBlock: '20px',
//         padding: '0 8px',
//         position: 'relative',
//         zIndex: 1,
//         overflow: 'visible'
//       }}
//     >
//       <SolidColorSlider
//         value={value}
//         onChange={handleChange}
//         direction={direction}
//         step={1}
//         marks={marks}
//         min={1}
//         max={5}
//         valueLabelDisplay="off"
//         disableSwap
//       />
//     </Box>
//   );
// }



import React,{useState} from 'react';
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
  1: '#CA1930',
  2: '#CA5419',
  3: '#DEAA1C',
  4: '#34C759',
  5: '#156E2D'
};

const darkerColor = (hexColor, factor = 0.7) => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const dr = Math.max(0, Math.floor(r * factor));
  const dg = Math.max(0, Math.floor(g * factor));
  const db = Math.max(0, Math.floor(b * factor));
  return `#${dr.toString(16).padStart(2, '0')}${dg
    .toString(16)
    .padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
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

// Styled slider
const SolidColorSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'direction'
})(({ value, direction }) => {
  const currentColor = thumbColors[value] || '#fff';
  const borderColor = darkerColor(currentColor);
  const shadowColor = hexToRgba(currentColor, 0.3);

  const trackTransition =
    direction === 'backward'
      ? 'width 150ms cubic-bezier(0.4,0,0.2,1) 80ms'
      : 'width 225ms cubic-bezier(0.4,0,0.2,1)';
  const thumbTransition =
    direction === 'backward'
      ? 'left 150ms cubic-bezier(0.4,0,0.2,1) 80ms'
      : 'left 225ms cubic-bezier(0.4,0,0.2,1)';

  return {
    height: 6,
    padding: '13px 0',
    '& .MuiSlider-rail': {
      height: 1,
      borderRadius: 0,
      backgroundColor: '#C0C5CB',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    '& .MuiSlider-track': {
      height: 6,
      borderRadius: 3,
      backgroundColor: currentColor,
      top: '50%',
      transform: 'translateY(-50%)',
      transition: trackTransition
    },
    '& .MuiSlider-thumb': {
      height: 14,
      width: 14,
      backgroundColor: currentColor,
      border: `2px solid ${borderColor}`,
      boxShadow: `0 0 0 3px ${shadowColor}`,
      transition: `background-color 0ms,border-color 0ms,box-shadow 0ms,${thumbTransition}`,
      '&:hover, &.Mui-focusVisible, &.Mui-active': {
        boxShadow: `0 0 0 3px ${shadowColor}`
      }
    },
    '& .MuiSlider-mark': {
      backgroundColor: '#C0C5CB',
      height: 6,
      width: 6,
      borderRadius: '50%',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    '& .MuiSlider-markActive': {
      backgroundColor: currentColor
    }
  };
});

export default function CustomSolidColorSlider({
  width = 316,
  initialWt = 50,
  onChangeHandler,
  ruleObj = { isBlocker:true }
}) {
  
 

  const getInitialIndex = () =>
  {
    if(ruleObj.isBlocker===true)
    {
      return {activeButton:5 , value:100 };
    }

    return {
      activeButton: getIndexValueFromWeight(initialWt),
      value: initialWt,
    };
  
  }

  const value = React.useMemo(getInitialIndex,[ruleObj]);
  console.log(`ID ==> ${ruleObj.id} , value`,value)
  const [direction, setDirection] = useState('none');
  const prevRef = React.useRef(value);

  // Sync on prop changes
  // React.useEffect(() => {
  //   if (ruleObj.Action === 1) {
  //     setValue(5);
  //     prevRef.current = 5;
  //   } else {
  //     const idx = getIndexValueFromWeight(initialWt);
  //     if (idx !== prevRef.current) {
  //       setValue(idx);
  //       prevRef.current = idx;
  //     }
  //   }
  // }, [initialWt, ruleObj.Action]);

  const handleChange = (e, newIdx) => {
    console.log(`e -------------> `,e)
    console.log(` newIdx ------------> `,newIdx)
    const dir = newIdx > prevRef.current ? 'forward' : 'backward';
    setDirection(dir);
    // setValue({activeButton:newIdx , value : getValueForButton(newIdx)});
    prevRef.current = newIdx;

    const newWeight = getValueForButton(newIdx);

    // Update localStorage
    const RuleDataInLC = JSON.parse(localStorage.getItem('RuleData')) || [];
    const updatedRuleData = RuleDataInLC.map(r =>
      r.id === ruleObj.id ? { ...r, weightage: newWeight } : r
    );
    localStorage.setItem('RuleData', JSON.stringify(updatedRuleData));

    // Notify parent
    onChangeHandler(updatedRuleData);
  };

  return (
    <Box
      sx={{
        width,
        marginBlock: '20px',
        padding: '0 8px',
        position: 'relative'
      }}
    >
      <SolidColorSlider
        value={value.activeButton}
        onChange={handleChange}
        direction={direction}
        step={1}
        marks={marks}
        min={1}
        max={5}
        disableSwap
        valueLabelDisplay="off"
        disabled={ruleObj.isBlocker}
      />
    </Box>
  );
}
