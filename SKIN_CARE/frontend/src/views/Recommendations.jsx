import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import ProductCard from './Components/ProductCard';

const Recommendations = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const data = location.state?.data;

    const [skincareEffect] = useState('Cleanser');
    const [makeupEffect] = useState('Foundation');

    if (!data || !data.general || !data.makeup) {
        return (
            <Container sx={{ mt: 10, textAlign: 'center' }}>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                    No analysis found. Let's start over!
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                >
                    Go to Analysis
                </Button>
            </Container>
        );
    }

    const { general, makeup } = data;

    const handleSkincareAR = () => {
        navigate('/ArSkincare', { state: { effect: skincareEffect, data } });
    };

    const handleMakeupAR = () => {
        navigate('/ArMakeup', { state: { effect: makeupEffect, data } });
    };

    return (
        <Container sx={{ mt: 6, pb: 10 }}>

            {/* ---------------- SKINCARE ---------------- */}
            <Typography
                variant="h3"
                textAlign="center"
                gutterBottom
                sx={{ fontWeight: 800 }}
            >
                Your Skincare Routine
            </Typography>

            <Button
                onClick={handleSkincareAR}
                variant="contained"
                sx={{
                    display: 'block',
                    mx: 'auto',
                    my: 3,
                    borderRadius: '50px'
                }}
            >
                ✨ Try AR Visualization
            </Button>

            {Object.keys(general).map((category) => (
                <Box key={category} sx={{ mb: 6 }}>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            color: '#6c5ce7',
                            mb: 2
                        }}
                    >
                        {category}
                    </Typography>

                    <Grid container spacing={3}>
                        {general[category]?.map((prod, index) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                                <ProductCard
                                    name={prod.name}
                                    brand={prod.brand}
                                    image={prod.img}
                                   // price={prod.price}
                                    url={prod.url}
                                    concern={prod.concern}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            ))}

            <Divider sx={{ my: 6 }} />

            {/* ---------------- MAKEUP ---------------- */}
            <Typography
                variant="h3"
                textAlign="center"
                gutterBottom
                sx={{ fontWeight: 800 }}
            >
                Recommended Makeup
            </Typography>

            <Button
                onClick={handleMakeupAR}
                variant="outlined"
                sx={{
                    display: 'block',
                    mx: 'auto',
                    my: 3,
                    borderRadius: '50px',
                    borderColor: '#6c5ce7',
                    color: '#6c5ce7'
                }}
            >
                💄 Virtual Makeup Try-On
            </Button>

            <Grid container spacing={3}>
                {makeup?.map((prod, index) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                        <Box>

                            {/* Product Card */}
                            <ProductCard
                                name={prod.name}
                                brand={prod.brand}
                                image={prod.img}
                               // price={prod.price}
                                url={prod.url}
                                concern={prod.concern}
                            />

                            {/* Shade Preview (if exists) */}
                            {prod.shade && prod.tone_color && (
                                <Box
                                    sx={{
                                        mt: 2,
                                        p: 2,
                                        borderRadius: 3,
                                        textAlign: 'center',
                                        backgroundColor: '#fafafa',
                                        boxShadow: 1
                                    }}
                                >
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        Shade: <b>{prod.shade}</b>
                                    </Typography>

                                    <Box
                                        sx={{
                                            width: 60,
                                            height: 60,
                                            borderRadius: '50%',
                                            backgroundColor: prod.tone_color,
                                            mx: 'auto',
                                            border: '2px solid #ccc'
                                        }}
                                    />

                                    <Chip
                                        label={`Tone Color`}
                                        size="small"
                                        sx={{ mt: 1 }}
                                    />
                                </Box>
                            )}
                        </Box>
                    </Grid>
                ))}
            </Grid>

        </Container>
    );
};

export default Recommendations;
