import React, { useRef, useState, useEffect } from "react";

const MakeupEffectApp = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [effect, setEffect] = useState("Foundation");
  const [beforeImage, setBeforeImage] = useState(null);
  const [afterImage, setAfterImage] = useState(null);

  // 1️⃣ Safe Webcam Lifecycle
  useEffect(() => {
    // Copy the ref to a local variable to satisfy React's cleanup requirements
    const currentVideo = videoRef.current; 
    let mediaStream;

    const startVideo = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (currentVideo) {
          currentVideo.srcObject = mediaStream;
          await currentVideo.play();
          setStream(mediaStream);
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
      }
    };
    startVideo();

    return () => {
      // Use the local variable to safely stop tracks
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
      }
      if (currentVideo) {
        currentVideo.srcObject = null;
      }
    };
  }, []); // Empty dependency array means this runs only on mount/unmount

  // 2️⃣ Apply Effect Logic
  const applyBackendEffect = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      
      const beforeURL = URL.createObjectURL(blob);
      setBeforeImage(beforeURL);

      const formData = new FormData();
      formData.append("file", blob, "capture.png"); // Binary transfer is more efficient
      formData.append("effect", effect);

      try {
        const res = await fetch("http://localhost:8001/apply_effect/", {
          method: "POST",
          body: formData,
        });
        
        if (!res.ok) throw new Error(`Backend Error: ${res.statusText}`);
        
        const resultBlob = await res.blob();
        const afterURL = URL.createObjectURL(resultBlob);
        setAfterImage(afterURL);
      } catch (err) {
        console.error("Error applying makeup effect:", err);
      }
    }, "image/png");
  };

  const handleExit = () => {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    window.history.back();
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", backgroundColor: "#fdfbfb", minHeight: "100vh" }}>
      <h2 className="logo-text" style={{ fontSize: "2.5rem", marginBottom: "30px" }}>🎨 GlowSync Live Effects</h2>

      {/* Styled Effect Selector */}
      <div style={{ marginBottom: "25px" }}>
        <label style={{ fontWeight: "600", color: "#2d3436" }}>Choose Magic:</label>
        <select 
          value={effect} 
          onChange={(e) => setEffect(e.target.value)}
          style={{ marginLeft: "10px", padding: "8px 15px", borderRadius: "20px", border: "1px solid #a29bfe" }}
        >
          <option value="Foundation">Soft Foundation</option>
          <option value="Concealer">Spot Concealer</option>
          <option value="Primer">Silk Primer</option>
        </select>
      </div>

      {/* Video Preview */}
      <div style={{ position: "relative", display: "inline-block" }}>
        <video
          ref={videoRef}
          style={{ width: "80%", maxWidth: "700px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
          autoPlay
          muted
        />
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>

      <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", gap: "20px" }}>
        <button onClick={applyBackendEffect} className="cta-button">
          Apply {effect}
        </button>
        <button onClick={handleExit} style={{ backgroundColor: "#ff7675" }} className="cta-button">
          Exit Studio
        </button>
      </div>

      {/* Before & After Grid */}
      {(beforeImage || afterImage) && (
        <div style={{ marginTop: "50px", animation: "fadeIn 0.5s ease" }}>
          <h3 style={{ color: "#6c5ce7" }}>✨ Transformation View</h3>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "20px" }}>
            {beforeImage && (
              <div style={{ textAlign: "center" }}>
                <p style={{ fontWeight: "bold" }}>Original</p>
                <img src={beforeImage} alt="Before" style={{ width: "300px", borderRadius: "15px", border: "3px solid #eee" }} />
              </div>
            )}
            {afterImage && (
              <div style={{ textAlign: "center" }}>
                <p style={{ fontWeight: "bold", color: "#6c5ce7" }}>GlowSync Enhanced</p>
                <img src={afterImage} alt="After" style={{ width: "300px", borderRadius: "15px", border: "3px solid #a29bfe" }} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MakeupEffectApp;