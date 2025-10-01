import React from 'react';
import { Box, Typography } from '@mui/material';
import WishlistList from '../components/Wishlist/WishlistList';

const WishlistPage = () => {
  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        Wishlist
      </Typography>
      <WishlistList />
    </Box>
  );
};

export default WishlistPage;
