import React from 'react';
import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';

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
 * shows a MUI tooltip with the rule's description.
 *
 * @param {object} props - The component's props.
 * @param {object} props.rowData - The data for the rule.
 * @param {string} props.rowData.name - The name of the rule.
 * @param {string} props.rowData.description - The description of the rule.
 * @param {number|string} [props.rowData.weightage] - Weightage to determine name color.
 * @param {string} [props.infoIconSrc] - Optional URL/path for a custom info icon image.
 */
const RuleNameDisplayWithCustomPopup = ({ rowData, infoIconSrc , textSize="14px" }) => {
  if (!rowData) {
    return null;
  }

  const { name, description, weightage } = rowData;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      <Typography
        component="span"
        sx={{
          color: weightage === 0 ? '#ADA9A9' : '#666666',
          fontSize:textSize,
          fontWeight: "bold",
        }}
      >
        {name}
      </Typography>
      
      {/* MUI Tooltip with High Z-Index */}
      {rowData?.description && (
        <Tooltip
          title={description}
          placement="right"
          arrow
          enterDelay={300} // Small delay before showing
          leaveDelay={100}  // Small delay before hiding
          PopperProps={{
            container: document.body, // Force render at body level for highest z-index
            sx: {
              zIndex: 9999, // Very high z-index to appear above everything,
            }
          }}
          componentsProps={{
            tooltip: {
              sx: {
                zIndex: 9999, // Very high z-index to appear above everything
                maxWidth: '200px',
                fontSize: '11px',
                backgroundColor: 'white',
                color: 'black',
                boxShadow: '0px 3px 6px rgba(0,0,0,0.16)',
                borderRadius: '10px',
                padding: '10px',
                border: '1px solid #e0e0e0',
                fontFamily: 'Mulish, sans-serif',
                lineHeight: '1.4',
                overflow: 'hidden',
                maxHeight: '180px',
              }
            },
            arrow: {
              sx: {
                color: 'white',
                '&::before': {
                  border: '1px solid #e0e0e0',
                }
              }
            }
          }}
        >
          <IconButton
            aria-label={`Info about ${name}`}
            size="small"
            sx={{
              padding: '2px',
              color: '#666666',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)'
              }
            }}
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
        </Tooltip>
      )}
    </Box>
  );
};

RuleNameDisplayWithCustomPopup.propTypes = {
  rowData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    weightage: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  infoIconSrc: PropTypes.string,
};

export default RuleNameDisplayWithCustomPopup;
