import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Fix: Use root-relative path for public folder assets
const unavailableImage = '/unavailable.png';

export default function ProductCard({
  name = "cream",
 // price = 2000,
  brand = "brand",
  url = "https://www.myntra.com/",
  concern = [],
  image = '',
  productAllergens = [],
}) {
  const selectedAllergens = ['Fragrance', 'Alcohol']; 

  const checkAllergens = () => {
    for (let allergen of selectedAllergens) {
      if (productAllergens.includes(allergen)) {
        return true;
      }
    }
    return false;
  };

  const allergenFlag = checkAllergens();

  const redirectProduct = () => {
    window.open(url, '_blank'); // Changed to open in new tab for better UX
  };

  const uniqueConcerns = [...new Set(concern)];

  return (
    <Box onClick={redirectProduct} sx={{ cursor: 'pointer', mb: 2 }}>
      <Card sx={{ maxWidth: "100%" }}>
        <CardMedia
          component="img"
          sx={{ height: 200, objectFit: 'contain', p: 1 }}
          image={image || unavailableImage}
          alt="Product image"
          // Fix: Ensure fallback if the provided image URL fails
          onError={(e) => { e.target.src = unavailableImage; }}
        />
        <CardContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {brand}
            {/*
            <Typography
              component="span"
              color="text.primary"
              sx={{ float: "right", fontWeight: "bold" }}
            >
              {price}
            </Typography>
            */}
          </Typography>
          <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1rem', height: '3rem', overflow: 'hidden' }}>
            {name.length > 40 ? name.substring(0, 40) + "..." : name}
          </Typography>
          <Grid container spacing={0.5}>
            {uniqueConcerns.filter((n) => n).map((item, index) => (
              <Grid item key={index}>
                <Typography
                  variant="caption"
                  sx={{ 
                    color: "white",
                    backgroundColor: "info.main",
                    borderRadius: "4px",
                    px: 1,
                    py: 0.5,
                    mr: 0.5,
                    display: 'inline-block'
                  }}
                >
                  {item}
                </Typography>
              </Grid>
            ))}
          </Grid>
          
          {allergenFlag && (
            <Typography
              variant="caption"
              color="error.main"
              sx={{ marginTop: 2, fontWeight: "bold", display: 'block' }}
            >
              Warning: Contains Allergens!
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}