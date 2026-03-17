import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router';

// MUI Imports
import Box from '@mui/material/Box'; 
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

// Controllers
import { putForm } from '../controllers/actions';

const skinToneValues = [1, 2, 3, 4, 5, 6];
const skinToneColors = [
    "rgb(249, 245, 236)", "rgb(250, 245, 234)", "rgb(240, 227, 171)",
    "rgb(206, 172, 104)", "rgb(105, 59, 41)", "rgb(33, 28, 40)",
];

const skinTypes = ["All", "Oily", "Normal", "Dry"];
const acnes = ['Low', 'Moderate', 'Severe'];
const otherConcerns = [
    'sensitive', 'fine lines', 'wrinkles', 'redness', 'pore', 'pigmentation', 
    'blackheads', 'whiteheads', 'blemishes', 'dark circles', 'eye bags', 'dark spots'
];

const Form = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    // Fix: Ensure we always have valid default values to prevent NaN errors
    const initialData = state?.data?.data || { skin_type: "Normal", detected_condition: "Healthy" };

    // Fix: Controlled state initialization
    const [currType, setCurrType] = useState(initialData.skin_type || "Normal");
    const [currTone, setCurrTone] = useState(3); // Default to a valid middle tone
    const [currAcne, setAcne] = useState("Low");
    
    const [features, setFeatures] = useState({
        "normal": false, "dry": false, "oily": false, "combination": false,
        "acne": false, "sensitive": false, "fine lines": false, "wrinkles": false,
        "redness": false, "dull": false, "pore": false, "pigmentation": false,
        "blackheads": false, "whiteheads": false, "blemishes": false, "dark circles": false,
        "eye bags": false, "dark spots": false
    });

    const handleChange = (event) => {
        const { name, checked } = event.target;
        setFeatures(prev => ({
            ...prev,
            [name]: checked,
        }));
    };

    const handleTone = (e) => setCurrTone(Number(e.target.value));
    const handleType = (e) => setCurrType(e.target.value);
    const handleAcne = (e) => setAcne(e.target.value);

    const handleSubmit = () => {
        let finalFeatures = { ...features };
        const normalizedType = (currType || "Normal").toLowerCase();

        // Business Logic for feature mapping
        if (normalizedType === 'all') {
            ['normal', 'dry', 'oily', 'combination'].forEach(t => finalFeatures[t] = true);
        } else {
            finalFeatures[normalizedType] = true;
        }

        if (currAcne !== "Low") finalFeatures['acne'] = true;

        // Convert to 1/0 for backend API
        const submitData = {};
        Object.entries(finalFeatures).forEach(([key, value]) => {
            submitData[key] = value ? 1 : 0;
        });

        putForm(submitData, currType, currTone, navigate);
    };

    return (
        <Container maxWidth="xs" sx={{ marginTop: "2vh", paddingBottom: "5vh" }}>
            <Typography variant="h5" textAlign="center" gutterBottom className="logo-text">
                Skin Analysis Results
            </Typography>

            <FormControl fullWidth sx={{ marginTop: "3vh" }}>
                <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={9}>
                        <InputLabel id="tone-label">Skin Tone</InputLabel>
                        <Select
                            labelId="tone-label"
                            value={currTone}
                            label="Skin Tone"
                            onChange={handleTone}
                            fullWidth
                        >
                            {skinToneValues.map((val) => (
                                <MenuItem key={val} value={val}>Tone {val}</MenuItem>
                            ))}
                        </Select>
                    </Grid>
                    <Grid item xs={3}>
                        <Box
                            sx={{
                                height: "3.5rem",
                                width: "3.5rem",
                                backgroundColor: skinToneColors[currTone - 1] || "#eee",
                                borderRadius: "12px",
                                border: "2px solid #fff",
                                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                            }}
                        />
                    </Grid>
                </Grid>

                <Box sx={{ mt: 4 }}>
                    <FormLabel component="legend" sx={{ fontWeight: 'bold', color: '#2d3436' }}>Skin Type</FormLabel>
                    <RadioGroup row value={currType} onChange={handleType}>
                        <Grid container>
                            {skinTypes.map((t) => (
                                <Grid item xs={6} key={t}>
                                    <FormControlLabel value={t} control={<Radio />} label={t} />
                                </Grid>
                            ))}
                        </Grid>
                    </RadioGroup>
                </Box>

                <Box sx={{ mt: 3 }}>
                    <FormLabel component="legend" sx={{ fontWeight: 'bold', color: '#2d3436' }}>Acne Severity</FormLabel>
                    <RadioGroup row value={currAcne} onChange={handleAcne}>
                        {acnes.map((ac) => (
                            <FormControlLabel key={ac} value={ac} control={<Radio />} label={ac} />
                        ))}
                    </RadioGroup>
                </Box>

                <Box sx={{ mt: 3 }}>
                    <FormLabel component="legend" sx={{ fontWeight: 'bold', color: '#2d3436' }}>Other Skin Concerns</FormLabel>
                    <Grid container sx={{ mt: 1 }}>
                        {otherConcerns.map((concern) => (
                            <Grid item xs={6} key={concern}>
                                <FormControlLabel 
                                    control={
                                        <Checkbox 
                                            checked={features[concern]} 
                                            onChange={handleChange} 
                                            name={concern} 
                                            color="secondary"
                                        />
                                    }
                                    label={concern.charAt(0).toUpperCase() + concern.slice(1)} 
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    fullWidth
                    className="cta-button"
                    sx={{ mt: 5, py: 2, borderRadius: '50px', textTransform: 'none', fontSize: '1.1rem' }}
                >
                    Generate GlowSync Regimen
                </Button>
            </FormControl>
        </Container>
    );
};

export default Form;