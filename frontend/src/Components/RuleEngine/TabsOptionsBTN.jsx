import SearchIcon from '@mui/icons-material/Search';
import React, { useState, useMemo } from 'react';
import { 
  Button, 
  Box, 
  Popover, 
  TextField, 
  InputAdornment,
  Typography,
  Divider
} from '@mui/material';

const DropDownMenu = ({ remainingBtn = [], onSelectTab }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    
    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };
  
    const handleTabSelect = (tab) => {
      if (onSelectTab) {
        onSelectTab(tab);
      }
      handleClose();
    };
  
    const filteredTabs = useMemo(() => {
      return remainingBtn.filter(tab => 
        tab.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }, [remainingBtn, searchQuery]);
  
    const open = Boolean(anchorEl);
  
    return (
      <>
        <Button
          disableRipple
          onClick={handleClick}
          sx={{
            fontWeight: 700,
            fontSize: '14px',
            padding: '5px 20px',
            borderRadius: 0,
            '&:hover': {
              backgroundColor: 'transparent',
            },
            textTransform: 'none',
            minWidth: 'auto',
          }}
        >
          {remainingBtn.length} more...
        </Button>
  
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          PaperProps={{
            sx: {
              width: '208px',          // Updated from 370px to 208px
              maxHeight: '368px',      // Updated from 208px to 368px
              padding: '20px 10px',
              borderRadius: '8px',
              '&::-webkit-scrollbar': {
                display: 'none',
            },
            }
          }}
        >
          {/* Search Box */}
          <Box mb={2}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search rules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
  
          {/* Scrollable List with completely hidden scrollbar */}
          <Box
            sx={{
              maxHeight: '290px',      // Adjusted to accommodate search box
              overflowY: 'auto',       // Enable vertical scrolling
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              // Hide scrollbar for all browsers
              // For WebKit browsers (Chrome, Safari, newer versions of Edge)
              '&::-webkit-scrollbar': {
                display: 'none',
              },
              // For Firefox
              scrollbarWidth: 'none',
              // For IE and older Edge
              msOverflowStyle: 'none',
            }}
          >
            {filteredTabs.length > 0 ? filteredTabs.map((tab) => (
              <Typography
                key={tab}
                onClick={() => handleTabSelect(tab)}
                sx={{
                  fontSize: '14px',
                  padding: '8px 10px',
                  cursor: 'pointer',
                  borderRadius: '5px',
                  '&:hover': {
                    backgroundColor: '#B5B7B9',
                  },
                }}
              >
                {tab}
              </Typography>
            )) : <Typography>No Such Tabs</Typography>}
          </Box>
        </Popover>
      </>
    );
  };
  
// export default DropDownMenu;

function TabsOptionsBTN({ displayedRules, selectedRule, setSelectedRule, width, ruleChangeHandler }) {
  let [selectedTab, setSelectedTab] = useState("All rules");
  
  // Will contain first 4 BTN that will get selected
  let firstFourBtn = Array.from(new Set(["All rules", "Custom Rules" , selectedTab, ...displayedRules.slice(0, 4)])).slice(0, 4);
  
  // Will contain remaining buttons that are not part of firstFourBtn
  let remainingBtn = displayedRules.filter((btn) => !firstFourBtn.includes(btn));

// let remainingBtn=Array.from({length:50},()=>"fewfewf")

  const handleTabClick = (tab) => {
    setSelectedTab(tab);
    
    // Update selectedRule if setSelectedRule is provided
    if (setSelectedRule) {
      setSelectedRule(tab);
    }
    
    // Call ruleChangeHandler if provided
    if (ruleChangeHandler) {
      ruleChangeHandler(tab);
    }
  };

  return (
    <Box 
      display="flex" 
      flexDirection="row"
      width={width || '100%'}
      
    >
      {firstFourBtn.map((tab) => (
        <Button
          key={tab}
          onClick={() => handleTabClick(tab)}
          disableRipple
          sx={{
            fontWeight: 700,
            fontSize: '14px',
            padding: '5px 20px',
            borderRadius: 0,
            borderBottom: selectedTab === tab ? '3px solid #11AF22' : 'none',
            color: selectedTab === tab ? '#11AF22' : 'inherit',
            '&:hover': {
              backgroundColor: 'transparent',
            },
            textTransform: 'none',
            width: "fit-content"
          }}
        >
          {tab}
        </Button>
      ))}
      
      {remainingBtn.length > 0 && (
        <DropDownMenu 
          remainingBtn={remainingBtn} 
          onSelectTab={handleTabClick}
        />
      )}
    </Box>
  );
}

export default TabsOptionsBTN;
