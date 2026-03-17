from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any
import uvicorn
import copy

app = FastAPI()

# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Request Model
# -----------------------------
class RecommendationRequest(BaseModel):
    features: Dict[str, Any]
    type: str
    tone: int


# -----------------------------
# Upload Endpoint (Mock)
# -----------------------------
@app.put("/upload")
async def upload_image(file: UploadFile = File(...)):
    return {
        "status": "success",
        "data": {
            "skin_type": "Normal",
            "detected_condition": "Healthy",
            "tone": 3
        }
    }


# -----------------------------
# CONFIG
# -----------------------------
BASE_URL = "http://localhost:3000"


# -----------------------------
# PRODUCT DATABASE
# -----------------------------
products_db = {

    "Oily": {
        "Cleansers": [
            {
                "name": "Charcoal Detox Cleanser",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/oily_cleanser1.png",
                #"price": "₹599",
                "url": "https://www.myntra.com/",
                "concern": ["Oil Control"]
            },
            {
                "name": "Tea Tree Oil Control Wash",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/oily_cleanser2.png",
                #"price": "₹549",
                "url": "https://www.myntra.com/",
                "concern": ["Acne Control"]
            }
        ],
        "Moisturizers": [
            {
                "name": "Matte Finish Aqua Gel",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/oily_moisturizer1.png",
                #"price": "₹450",
                "url": "https://www.myntra.com/",
                "concern": ["Non-greasy"]
            },
            {
                "name": "Oil-Free Hydration Gel",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/oily_moisturizer2.png",
               # "price": "₹499",
                "url": "https://www.myntra.com/",
                "concern": ["Lightweight"]
            }
        ]
    },

    "Dry": {
        "Cleansers": [
            {
                "name": "Ceramide Hydrating Cleanser",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/dry_cleanser1.png",
                #"price": "₹499",
                "url": "https://www.myntra.com/",
                "concern": ["Hydration"]
            },
            {
                "name": "Milk Cream Gentle Wash",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/dry_cleanser2.png",
                #"price": "₹529",
                "url": "https://www.myntra.com/",
                "concern": ["Dryness"]
            }
        ],
        "Moisturizers": [
            {
                "name": "Deep Repair Barrier Cream",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/dry_moisturizer1.png",
                #"price": "₹750",
                "url": "https://www.myntra.com/",
                "concern": ["Intense Moisture"]
            },
            {
                "name": "Shea Butter Night Cream",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/dry_moisturizer2.png",
                #"price": "₹699",
                "url": "https://www.myntra.com/",
                "concern": ["Nourishing"]
            }
        ]
    },

    "Normal": {
        "Cleansers": [
            {
                "name": "Gentle pH Balance Wash",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/normal_cleanser1.png",
                #"price": "₹499",
                "url": "https://www.myntra.com/",
                "concern": ["Daily Care"]
            },
            {
                "name": "Daily Refresh Cleanser",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/normal_cleanser2.png",
                #"price": "₹479",
                "url": "https://www.myntra.com/",
                "concern": ["Fresh Skin"]
            }
        ],
        "Moisturizers": [
            {
                "name": "Daily Balance Hydrating Gel",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/normal_moisturizer1.png",
                #"price": "₹650",
                "url": "https://www.myntra.com/",
                "concern": ["Balanced"]
            },
            {
                "name": "Light Glow Moisturizer",
                "brand": "GlowSync",
                "img": f"{BASE_URL}/normal_moisturizer2.png",
                #"price": "₹599",
                "url": "https://www.myntra.com/",
                "concern": ["Soft Finish"]
            }
        ]
    }
}


# -----------------------------
# SUNSCREEN
# -----------------------------
sunscreen_product = [
    {
        "name": "Clear-Finish SPF 50",
        "brand": "GlowSync",
        "img": f"{BASE_URL}/sunscreen.png",
        #"price": "₹550",
        "url": "https://www.myntra.com/",
        "concern": ["UV Protection"]
    }
]


# -----------------------------
# FOUNDATION BY TONE
# -----------------------------
foundation_db = {
    1: "foundation1.png",
    2: "foundation2.png",
    3: "foundation3.png",
    4: "foundation4.png",
    5: "foundation5.png",
    6: "foundation6.png"
}


# -----------------------------
# Recommendation Endpoint
# -----------------------------
@app.put("/recommend")
async def get_recommendations(request: RecommendationRequest):

    user_skin_type = request.type.strip().capitalize()
    if user_skin_type not in products_db:
        user_skin_type = "Normal"

    user_tone = request.tone
    if user_tone not in foundation_db:
        user_tone = 3

    selected_products = copy.deepcopy(products_db[user_skin_type])
    selected_products["Sunscreen"] = sunscreen_product

    makeup_product = [
        {
            "name": f"Glow Foundation - Tone {user_tone}",
            "brand": "GlowSync",
            "img": f"{BASE_URL}/{foundation_db[user_tone]}",
            #"price": "₹899",
            "url": "https://www.myntra.com/",
            "concern": ["Shade Match"]
        }
    ]

    return {
        "general": selected_products,
        "makeup": makeup_product
    }


# -----------------------------
# Run Server
# -----------------------------
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
