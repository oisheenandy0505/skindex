from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import json

from analyzer import (
    analyze_ingredients,
    extract_ingredients_from_image,
    compare_products,
    check_routine,
)

app = FastAPI(title="Skindex API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class DecodeRequest(BaseModel):
    ingredients: str
    skin_concerns: Optional[list[str]] = []
    product_name: Optional[str] = ""


class CompareRequest(BaseModel):
    ingredients_a: str
    name_a: Optional[str] = "Product A"
    ingredients_b: str
    name_b: Optional[str] = "Product B"
    skin_concerns: Optional[list[str]] = []


class RoutineProduct(BaseModel):
    name: Optional[str] = ""
    ingredients: str


class RoutineRequest(BaseModel):
    products: list[RoutineProduct]
    skin_concerns: Optional[list[str]] = []


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/decode")
def decode(req: DecodeRequest):
    result = analyze_ingredients(req.ingredients, req.skin_concerns, req.product_name)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@app.post("/api/scan")
async def scan(
    file: UploadFile = File(...),
    product_name: str = Form(""),
    skin_concerns: str = Form("[]"),
):
    concerns = json.loads(skin_concerns)
    media_type_map = {"jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "webp": "image/webp"}
    ext = (file.filename or "").split(".")[-1].lower()
    media_type = media_type_map.get(ext, "image/jpeg")

    image_bytes = await file.read()
    extracted = extract_ingredients_from_image(image_bytes, media_type)

    if not extracted:
        raise HTTPException(status_code=422, detail="Could not find an ingredient list in this image. Try a clearer photo.")

    result = analyze_ingredients(extracted, concerns, product_name)
    result["extracted_ingredients"] = extracted
    return result


@app.post("/api/compare")
def compare(req: CompareRequest):
    result_a = analyze_ingredients(req.ingredients_a, req.skin_concerns, req.name_a)
    result_b = analyze_ingredients(req.ingredients_b, req.skin_concerns, req.name_b)

    if "error" in result_a:
        raise HTTPException(status_code=400, detail=f"Product A: {result_a['error']}")
    if "error" in result_b:
        raise HTTPException(status_code=400, detail=f"Product B: {result_b['error']}")

    comparison = compare_products(result_a, result_b, req.skin_concerns)
    return {"product_a": result_a, "product_b": result_b, "comparison": comparison}


@app.post("/api/routine")
def routine(req: RoutineRequest):
    if len(req.products) < 2:
        raise HTTPException(status_code=400, detail="Add at least 2 products.")

    analyzed = []
    for p in req.products:
        r = analyze_ingredients(p.ingredients, req.skin_concerns, p.name)
        if "error" not in r:
            analyzed.append(r)

    if len(analyzed) < 2:
        raise HTTPException(status_code=400, detail="Could not analyze enough products.")

    result = check_routine(analyzed, req.skin_concerns)
    result["products"] = analyzed
    return result