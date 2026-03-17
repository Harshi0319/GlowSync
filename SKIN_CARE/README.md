# 🌟 GlowSync - AI Powered Skin Product Recommendation System

GlowSync is an **AI-driven skincare analysis and recommendation system** that uses **deep learning, computer vision, and similarity-based filtering** to provide personalized skincare solutions.

This project analyzes facial images to detect **skin type, tone, and common skin issues** such as acne, pimples, dark spots, and pigmentation, and recommends suitable skincare products along with natural remedies and lifestyle guidance.

---

## 📌 Abstract

Skin health plays a crucial role in personal well-being and confidence. This project presents an intelligent skincare recommendation system that leverages **facial image analysis and machine learning techniques** to identify skin conditions.

The system integrates:
- Computer Vision
- Deep Learning (EfficientNet Models)
- Clustering Techniques
- Recommendation Systems

It provides **personalized skincare recommendations** based on detected skin conditions and user inputs. :contentReference[oaicite:0]{index=0}

---

## 🚀 Features

- 🔍 Skin type detection (Oily, Dry, Normal)
- 😷 Acne & skin issue detection
- 🎨 Skin tone classification
- 🧠 Deep learning-based analysis (EfficientNet)
- 🧪 Ingredient-based product recommendation
- ⚠️ Allergy-aware suggestions
- 🎥 Real-time webcam skin analysis
- 💬 AI-based skincare guidance
- 🌿 Natural remedies & lifestyle tips

---

## 🧠 Methodology

The system follows a structured pipeline:

1. **Image Input**
   - Webcam capture or image upload

2. **Face Detection**
   - Facial landmark extraction

3. **Skin Extraction**
   - HSV & YCbCr color space filtering
   - K-Means clustering

4. **Deep Learning Classification**
   - EfficientNetB0 → Skin Type
   - EfficientNetV2S → Skin Issues

5. **Skin Tone Detection**
   - Fitzpatrick scale mapping

6. **Recommendation Engine**
   - Cosine similarity-based product matching

---

## 📊 Results

- ✅ Skin Classification Accuracy: **~80%**
- ✅ Disease Detection Accuracy: **~87.67%**
- ⚡ Fast Response Time:
  - Face detection: ~2 seconds  
  - Processing: Few seconds  
  - Recommendation: < 3 seconds  

The system demonstrates **efficient real-time performance and reliable predictions**. :contentReference[oaicite:1]{index=1}

---

## 🏗️ System Architecture

The system integrates multiple modules:

- Computer Vision (Face Detection)
- Deep Learning Models
- Clustering Algorithms
- Recommendation Engine
- Web Application (Frontend + Backend)

---

## 💻 Tech Stack

### Frontend
- React.js

### Backend
- Node.js / Firebase

### AI & ML
- TensorFlow
- OpenCV
- Scikit-learn
- MediaPipe

---

## 📁 Project Structure
