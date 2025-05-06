import { styled } from '@mui/material/styles';
import Switch from '@mui/material/Switch';

const IOSSwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  // --- Overall container size - Adjust if needed ---
  // You might need to change width/height here if the new thumb
  // size doesn't fit well or requires different movement.
  // Example: width: 50, height: 21 for a wider track
  width: 42, // Original container width
  height: 26, // Original container height
  // -------------------------------------------------
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2, // This margin positions the thumb inside the track
    transitionDuration: '300ms',
    '&.Mui-checked': {
      // --- Translate distance - Adjust if needed ---
      // This value might need to change based on the new thumb width
      // and overall container width to look correct.
      // Original thumb (22px) moved 16px in 42px track (42-22-2-2=16)
      // New thumb (33px) might need less travel (e.g., 42-33-2-2 = 5px?)
      transform: 'translateX(16px)', // Keep original for now, adjust visually if needed
      // ---------------------------------------------
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: '#7F0717', // ON color
        opacity: 1,
        border: 0,
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#33cf4d',
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color: theme.palette.mode === 'light' ? theme.palette.grey[100] : theme.palette.grey[600],
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    // --- Updated Thumb Dimensions ---
    width: 33,  // Changed from 22
    height: 17, // Changed from 22
    // --------------------------------
  },
  '& .MuiSwitch-track': {
    // --- Track border radius - Adjust if needed ---
    // May want this to match the new thumb height / 2
    // e.g., borderRadius: 17 / 2,
    borderRadius: 26 / 2, // Keep original for now
    // --------------------------------------------
    backgroundColor: '#333333', // OFF color (dark grey)
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
  },
}));

export default IOSSwitch;
