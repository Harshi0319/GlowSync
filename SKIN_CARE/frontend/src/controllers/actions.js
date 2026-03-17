/**
 * Helper to fix 422 Unprocessable Entity errors.
 * Converts a Base64 webcam image string into a binary Blob object.
 * This allows FastAPI to process the image as a standard 'UploadFile'.
 */
const makeblob = (dataURL) => {
    const BASE64_MARKER = ';base64,';
    const parts = dataURL.split(BASE64_MARKER);
    const contentType = parts[0].split(':')[1];
    const raw = window.atob(parts[1]);
    const uInt8Array = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; ++i) {
        uInt8Array[i] = raw.charCodeAt(i);
    }
    return new Blob([uInt8Array], { type: contentType });
};

/**
 * Uploads the captured selfie to the backend for analysis.
 * Navigates to the Form page upon successful completion.
 */
export const UploadImage = (imageSrc, navigate) => {
    const data = new FormData();
    // Appending binary image data
    data.append("file", makeblob(imageSrc), "selfie.jpg"); 
    
    fetch("http://localhost:8000/upload", { 
        method: "put", 
        body: data 
    })
    .then(res => res.json())
    .then(data => {
        // If no error, pass analysis results to the Form view
        if (!data.error) {
            navigate("/form", { state: { data } });
        }
    })
    .catch(err => console.error("Upload Error:", err));
};

/**
 * Sends user concerns and skin profile to the recommendation engine.
 * The 'currType' determines which unique products are returned (Oily, Dry, Normal).
 */
export const putForm = (features, currType, currTone, navigate) => {
    fetch("http://localhost:8000/recommend", {
        method: "put",
        headers: { 
            "Content-Type": "application/json" 
        },
        // Sending skin type for dynamic, personalized results
        body: JSON.stringify({ 
            "features": features, 
            "type": currType, 
            "tone": currTone 
        }) 
    })
    .then(res => res.json())
    .then(data => {
        // Navigate to recommendations page with filtered data
        if (!data.error) {
            navigate("/recs", { state: { data } });
        }
    })
    .catch(err => console.error("Recommendation Error:", err));
};