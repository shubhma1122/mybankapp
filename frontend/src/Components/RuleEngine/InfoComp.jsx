import React from 'react';
import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';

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
 * @param {boolean} [props.rowData.blocker] - Whether the rule is a blocker.
 */
const RuleNameDisplayWithCustomPopup = ({ rowData }) => {

  console.log(`rowData`,rowData);
  if (!rowData) {
    return null;
  }

  const { name, description, weightage, blocker } = rowData;

  // Determine the icon color based on blocker and weightage
  const iconColor = (blocker === true || weightage === 0) ? '#ADA9A9' : '#666666';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      <Typography
        component="span"
        sx={{
          color: weightage === 0 ? '#ADA9A9' : '#666666',
          fontSize: '16px',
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
                fontSize: '10px',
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
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)'
              }
            }}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={1.5} 
              className="size-6"
              style={{ 
                width: '16px', 
                height: '16px',
                stroke: iconColor
              }}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" 
              />
            </svg>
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
    blocker: PropTypes.bool,
  }).isRequired,
};

export default RuleNameDisplayWithCustomPopup;
