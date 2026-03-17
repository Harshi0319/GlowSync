import React, { useRef, useCallback, useState, useEffect } from "react";
import Webcam from "react-webcam";
import * as faceapi from 'face-api.js';

// MUI
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function getWindowDimensions() {
    const { innerWidth: width, innerHeight: height } = window;
    return { width, height };
}

const aspectRatio = 4 / 3;
const thresholdPercentFace = 0.3;
const thresholdFaceScore = 0.7;

function useWindowDimensions() {
    const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());

    useEffect(() => {
        function handleResize() {
            setWindowDimensions(getWindowDimensions());
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowDimensions;
}

const WebcamCapture = ({ setImageSrc }) => {
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();
    
    // Calculate dimensions to ensure centering
    let camWidth = Math.min(windowWidth * 0.9, 400); // Max width of 400px for mobile-view
    let camHeight = camWidth * (1 / aspectRatio);

    const videoConstraints = {
        height: camHeight,
        width: camWidth,
        facingMode: "user",
        aspectRatio: aspectRatio
    };

    const webcamRef = useRef(null);

    // Fix: Added setImageSrc to dependency array to resolve ESLint warning
    const capture = useCallback(() => {
        if (webcamRef.current) {
            const imageSrc = webcamRef.current.getScreenshot();
            setImageSrc(imageSrc);
        }
    }, [webcamRef, setImageSrc]);

    const [initialising, setInitialising] = useState(false);
    
    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URI = '/models'; // Simplified path for public folder
            setInitialising(true);
            try {
                await Promise.all([
                    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URI),
                ]);
                console.log("Face-api models imported successfully");
            } catch (err) {
                console.error("Error loading face-api models:", err);
            } finally {
                setInitialising(false);
            }
        };
        loadModels();
    }, []);

    const [faceOK, setFaceOK] = useState("Initializing...");

    const handleVideoOnPlay = () => {
        const interval = setInterval(async () => {
            if (webcamRef.current && webcamRef.current.video) {
                const detections = await faceapi.detectAllFaces(
                    webcamRef.current.video, 
                    new faceapi.TinyFaceDetectorOptions()
                );

                if (detections.length > 1) {
                    setFaceOK("Multiple faces detected");
                } else if (detections.length === 1) {
                    const det = detections[0];
                    const boxArea = det.box.height * det.box.width;
                    const imageArea = videoConstraints.width * videoConstraints.height;
                    const percentFace = boxArea / imageArea;

                    if (percentFace < thresholdPercentFace) {
                        setFaceOK("Come closer");
                    } else if (det.score < thresholdFaceScore) {
                        setFaceOK("Blurry or Low Lighting");
                    } else {
                        setFaceOK("OK");
                    }
                } else {
                    setFaceOK("No face detected");
                }
            }
        }, 500);
        return () => clearInterval(interval);
    };

    return (
        <Grid container direction="column" alignItems="center" spacing={2}>
            <Grid item xs={12}>
                <Typography variant="h6" color={faceOK === "OK" ? "success.main" : "error.main"}>
                    {initialising ? "Loading Models..." : faceOK}
                </Typography>
            </Grid>
            
            <Grid item xs={12}>
                <Box sx={{ 
                    border: '4px solid', 
                    borderColor: faceOK === "OK" ? 'success.main' : 'grey.300',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    lineHeight: 0 // Removes ghost spacing
                }}>
                    <Webcam
                        id="webcam"
                        audio={false}
                        mirrored={true} // Fix: Added mirrored for natural user experience
                        height={videoConstraints.height}
                        width={videoConstraints.width}
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        videoConstraints={videoConstraints}
                        onUserMedia={handleVideoOnPlay}
                    />
                </Box>
            </Grid>

            <Grid item xs={12} sx={{ width: '100%', maxWidth: camWidth }}>
                <Button
                    onClick={capture}
                    variant="contained"
                    disabled={initialising || faceOK !== "OK"}
                    fullWidth
                    size="large"
                >
                    Capture Photo
                </Button>
            </Grid>
        </Grid>
    );
};

export default WebcamCapture;