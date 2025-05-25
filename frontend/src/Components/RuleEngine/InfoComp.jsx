import React, { useState } from 'react';
import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Default Info Icon (Material UI Info Icon Outline)
const DefaultInfoIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    height="16px"
    viewBox="0 0 24 24"
    width="16px"
    fill="currentColor"
    {...props}
  >
    <path d="M0 0h24v24H0V0z" fill="none" />
    <path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
  </svg>
);

/**
 * RuleNameDisplayWithCustomPopup component
 * Displays a rule name and an info icon. Hovering over the info icon
 * shows a custom popup with the rule's description.
 *
 * @param {object} props - The component's props.
 * @param {object} props.rowData - The data for the rule.
 * @param {string} props.rowData.name - The name of the rule.
 * @param {string} props.rowData.description - The description of the rule.
 * @param {number|string} [props.rowData.weightage] - Weightage to determine name color.
 * @param {string} [props.infoIconSrc] - Optional URL/path for a custom info icon image.
 */
const RuleNameDisplayWithCustomPopup = ({ rowData, infoIconSrc }) => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  if (!rowData) {
    return null;
  }

  const { name, description, weightage } = rowData;

  const handleMouseEnter = () => {
    setIsPopupVisible(true);
  };

  const handleMouseLeave = () => {
    setIsPopupVisible(false);
  };

  const popupContent = (
    <Typography
      component="div"
      sx={{
        color: 'black', // Text color for the description
        fontSize: '12px', // Adjust font size for readability
        // wordBreak: 'break-word', // Crucial for narrow containers
        // The actual overflow and scrolling are handled by the parent Box of this Typography
      }}
    >
      {description}
    </Typography>
  );

  const popupStyles = {
    position: 'absolute',
    top: '0%', // Align with the top of the icon's relative container
    left: '50%', // Position to the right of the icon
    marginLeft: '8px', // Small gap between icon and popup
    zIndex: 1301, // Ensure it's above other elements (MUI Tooltip is around 1500, Popper 1300)
    
    // --- Styling from your request ---
    backgroundColor: 'white',
    color: 'black', // Default text color for the box itself
    boxShadow: '0px 3px 6px rgba(0,0,0,0.16)',
    width: '200px', // Explicit width as requested
    padding: '10px',
    maxHeight:"180px",
    // overflowY: 'scroll', // Always show vertical scrollbar
    overflow: 'hidden', // Optionally hide horizontal scroll if needed
    boxSizing: 'border-box', // Important: width includes padding
    borderRadius:"10px"
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      <Typography
        component="span"
        sx={{
          color: weightage === 0 ? '#ADA9A9' : '#666666',
          fontSize: '14px',
          fontWeight:"bold" , 
        }}
      >
        {name}
      </Typography>
      
      {/* Container for the icon and its positioned popup */}
      { rowData?.description &&
      <Box 
        sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <IconButton
          aria-label={`Info about ${name}`}
          size="small"
          sx={{
            padding: '2px', // Minimal padding for the icon button
            color: '#666666', // Icon color
          }}
          // No onClick needed for hover, but can be added for other purposes
        >
          {infoIconSrc ? (
            <img
              src={infoIconSrc}
              alt="info"
              style={{ width: '16px', height: '16px', display: 'block' }}
            />
          ) : (
            <DefaultInfoIcon style={{ width: '16px', height: '16px' }} />
          )}
        </IconButton>

        {isPopupVisible && (
          <Box sx={popupStyles}>
            {popupContent}
          </Box>
        )}
      </Box>}
    </Box>
  );
};

RuleNameDisplayWithCustomPopup.propTypes = {
  rowData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    weightage: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  infoIconSrc: PropTypes.string,
};

export default RuleNameDisplayWithCustomPopup;
