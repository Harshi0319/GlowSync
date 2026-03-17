import React, { useState, useEffect } from 'react';
import { UploadImage } from '../controllers/actions';
import { useNavigate } from 'react-router-dom';
import WebcamCapture from './Components/webCam';

// MUI Imports
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function ImageInput() {
    const [landingPage, setLandingPage] = useState(true);
    const [imageSrc, setImageSrc] = useState(null);
    const navigate = useNavigate();

    // Effectively handle the upload once imageSrc is updated
    useEffect(() => {
        if (imageSrc !== null) {
            console.log("Image captured, starting upload...");
            UploadImage(imageSrc, navigate);
        }
    }, [imageSrc, navigate]);

    return (
        <Container 
            maxWidth="xs" 
            sx={{
                padding: 0, 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                minHeight: '100vh', // Centers vertically on the screen
                backgroundColor: '#f5f5f5'
            }}
        >
            <Grid 
                container 
                direction="column" 
                alignItems="center" 
                justifyContent="center" 
                spacing={2}
                sx={{ width: '100%' }}
            >
                {landingPage ? (
                    <Grid item sx={{ textAlign: "center" }}>
                        <Box sx={{ mb: 3 }}>
                            <PhotoCameraIcon sx={{ fontSize: "5em", color: 'primary.main' }}/>    
                        </Box>
                        <Button 
                            onClick={() => setLandingPage(false)} 
                            variant="contained"
                            size="large"
                            sx={{ borderRadius: '20px', px: 4 }}
                        >
                            Take a photo
                        </Button>
                    </Grid>
                ) : (
                    <Grid item xs={12} sx={{ width: '100%', textAlign: 'center' }}>
                        {/* Webcam component handles its own internal centering */}
                        <WebcamCapture setImageSrc={setImageSrc}/>
                    </Grid>
                )}
            </Grid>   
        </Container>
    );
}

export default ImageInput;