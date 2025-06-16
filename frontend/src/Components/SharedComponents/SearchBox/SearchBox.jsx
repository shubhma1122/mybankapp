import { Box, InputBase, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useState, useEffect } from 'react';


const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
};

const SearchBox = ({ setSearchTerm, searchTerm , width ="174px" }) => {
  // Local state for immediate input changes
  const [inputValue, setInputValue] = useState(searchTerm);
  
  // Debounced version of the input value
  const debouncedInputValue = useDebounce(inputValue, 400);

  // Only call setSearchTerm when the debounced value changes
  useEffect(() => {
    if(setSearchTerm)
    {
      setSearchTerm(debouncedInputValue);
    }
  }, [debouncedInputValue, setSearchTerm]);

  return (
    <Box
      sx={{
        position: 'relative',
        border: '1px solid #E9ECEF',
        borderRadius: '6px',
        backgroundColor: '#FFFFFF',
        width: width,
        height: '30px',
        display: 'flex',
        transition: 'box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        '&:focus-within': {
          boxShadow: '0 1px 6px rgba(32,33,36,0.40)',
        }
      }}
    >
      <InputBase
        placeholder="Search"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        sx={{
          ml: 1,
          flex: 1,
          height: '100%',
          width: '100%',
          fontSize: '14px',
          '&.Mui-focused': {
            '& .MuiInputBase-input': {
              borderColor: '#3b78e7',
            },
          },
          '& .MuiInputBase-input': {
            padding: '0 8px',
            height: '100%',
            width: '100%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }
        }}
        startAdornment={
          <InputAdornment position="start">
            <SearchIcon sx={{ fontSize: 20, color: '#9aa0a6' }} />
          </InputAdornment>
        }
      />
    </Box>
  );
};

export default SearchBox;