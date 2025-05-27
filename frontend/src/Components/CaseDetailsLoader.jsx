import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const DataTableLoader = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '48vh',
        width: '100%',
        backgroundColor: '#f8f9fa',
        borderRadius: '4px',
        gap: 2,
        border: '1px solid #e0e0e0'
      }}
    >
      <CircularProgress 
        size={40} 
        thickness={4}
        sx={{ 
          color: '#156C2D' 
        }} 
      />
      <Typography 
        variant="body2" 
        sx={{ 
          color: '#666666', 
          fontSize: '14px',
          fontWeight: 500
        }}
      >
        Loading JSON Rules...
      </Typography>
    </Box>
  );
};

export default DataTableLoader;
