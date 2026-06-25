import anthropic
import json
import re
import os
import base64
from data.ingredients import INGREDIENT_KNOWLEDGE, CONFLICT_PAIRS

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])


def build_knowledge_context(ingredient_list: list[str]) -> dict:
    matched, greenwashing_flags, hormonal_triggers, irritants = [], [], [], []
    ingredient_list_lower = [i.lower().strip() for i in ingredient_list]

    for entry in INGREDIENT_KNOWLEDGE:
        all_names = [entry["name"].lower()] + [a.lower() for a in entry.get("aliases", [])]
        for user_ing in ingredient_list_lower:
            if any(known in user_ing or user_ing in known for known in all_names):
                matched.append(entry)
                if entry.get("greenwashing"):
                    greenwashing_flags.append(entry["name"])
                if entry.get("hormonal_acne_trigger"):
                    hormonal_triggers.append(entry["name"])
                if entry.get("irritant"):
                    irritants.append(entry["name"])
                break

    conflicts = []
    for pair in CONFLICT_PAIRS:
        found = []
        for trigger in pair["ingredients"]:
            for user_ing in ingredient_list_lower:
                if trigger in user_ing or user_ing in trigger:
                    found.append(trigger)
                    break
        if len(found) == len(pair["ingredients"]):
            conflicts.append(pair)

    return {
        "matched_ingredients": matched,
        "greenwashing_flags": greenwashing_flags,
        "hormonal_acne_triggers": hormonal_triggers,
        "irritants": irritants,
        "conflicts": conflicts,
    }


def parse_json_response(raw: str) -> dict:
    raw = re.sub(r"```json|```", "", raw).strip()
    return json.loads(raw)


def analyze_ingredients(ingredient_text: str, skin_concerns: list[str] = None, product_name: str = "") -> dict:
    raw_ingredients = [
        i.strip().rstrip(".,;")
        for i in re.split(r"[,\n]", ingredient_text)
        if i.strip()
    ]
    if not raw_ingredients:
        return {"error": "No ingredients found."}

    kb = build_knowledge_context(raw_ingredients)
    concerns_str = ", ".join(skin_concerns) if skin_concerns else "not specified"

    prompt = f"""You are an expert cosmetic chemist. Analyze this product for someone with these concerns: {concerns_str}.

PRODUCT: {product_name or 'Unknown'}
INGREDIENTS: {ingredient_text}

KB DATA:
- Matched: {json.dumps([m['name'] for m in kb['matched_ingredients']])}
- Greenwashing: {kb['greenwashing_flags']}
- Hormonal triggers: {kb['hormonal_acne_triggers']}
- Irritants: {kb['irritants']}
- Conflicts: {json.dumps([c['issue'] for c in kb['conflicts']])}

Return ONLY raw JSON:
{{
  "overall_rating": "Great|Good|Mixed|Concerning",
  "score": <1-10>,
  "one_line_verdict": "string",
  "what_it_does_well": ["..."],
  "watch_out_for": ["..."],
  "greenwashing_callouts": ["..."],
  "hormonal_acne_flags": ["..."],
  "ingredient_conflicts": ["..."],
  "star_ingredients": ["..."],
  "skip_ingredients": ["..."],
  "best_for": ["..."],
  "bottom_line": "string"
}}"""

    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=1000,
        messages=[{"role": "user", "content": prompt}]
    )
    try:
        result = parse_json_response(response.content[0].text)
        result["total_ingredients"] = len(raw_ingredients)
        result["ingredient_list"] = raw_ingredients
        result["product_name"] = product_name
        return result
    except Exception:
        return {"error": "Parse failed", "raw": response.content[0].text}


def extract_ingredients_from_image(image_bytes: bytes, media_type: str) -> str | None:
    b64 = base64.standard_b64encode(image_bytes).decode("utf-8")
    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=500,
        messages=[{
            "role": "user",
            "content": [
                {"type": "image", "source": {"type": "base64", "media_type": media_type, "data": b64}},
                {"type": "text", "text": "Extract only the ingredient list from this skincare label. Return just the comma-separated INCI ingredient list, nothing else. If none found, return 'NO_INGREDIENTS_FOUND'."}
            ]
        }]
    )
    result = response.content[0].text.strip()
    return None if "NO_INGREDIENTS_FOUND" in result else result


def compare_products(product_a: dict, product_b: dict, skin_concerns: list[str] = None) -> dict:
    concerns_str = ", ".join(skin_concerns) if skin_concerns else "not specified"
    prompt = f"""Expert cosmetic chemist comparing two products for someone with: {concerns_str}.

PRODUCT A: {product_a.get('product_name','Product A')} — Score: {product_a.get('score','?')}/10
Stars: {product_a.get('star_ingredients',[])} | Skip: {product_a.get('skip_ingredients',[])}

PRODUCT B: {product_b.get('product_name','Product B')} — Score: {product_b.get('score','?')}/10
Stars: {product_b.get('star_ingredients',[])} | Skip: {product_b.get('skip_ingredients',[])}

Return ONLY raw JSON:
{{
  "winner": "A|B|Tie",
  "winner_reason": "string",
  "categories": {{
    "active_ingredients": {{"winner": "A|B|Tie", "reason": "string"}},
    "safety": {{"winner": "A|B|Tie", "reason": "string"}},
    "value_for_money": {{"winner": "A|B|Tie", "reason": "string"}},
    "for_skin_concerns": {{"winner": "A|B|Tie", "reason": "string"}}
  }},
  "product_a_pros": ["..."],
  "product_a_cons": ["..."],
  "product_b_pros": ["..."],
  "product_b_cons": ["..."],
  "verdict": "string"
}}"""

    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=800,
        messages=[{"role": "user", "content": prompt}]
    )
    try:
        return parse_json_response(response.content[0].text)
    except Exception:
        return {"error": "Parse failed"}


def check_routine(products: list[dict], skin_concerns: list[str] = None) -> dict:
    concerns_str = ", ".join(skin_concerns) if skin_concerns else "not specified"
    summary = [{"name": p.get("product_name", f"Product {i+1}"), "score": p.get("score"), "stars": p.get("star_ingredients", []), "skip": p.get("skip_ingredients", []), "conflicts": p.get("ingredient_conflicts", [])} for i, p in enumerate(products)]

    prompt = f"""Expert cosmetic chemist analyzing a full skincare routine for: {concerns_str}.

ROUTINE: {json.dumps(summary, indent=2)}

Check for cross-product conflicts, redundancies, missing steps, synergies.

Return ONLY raw JSON:
{{
  "routine_score": <1-10>,
  "overall_verdict": "string",
  "cross_product_conflicts": ["..."],
  "redundancies": ["..."],
  "missing": ["..."],
  "synergies": ["..."],
  "order_recommendation": ["step 1", "step 2"],
  "product_ratings": [{{"name": "string", "role_in_routine": "string", "keep": true, "reason": "string"}}],
  "bottom_line": "string"
}}"""

    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=1000,
        messages=[{"role": "user", "content": prompt}]
    )
    try:
        return parse_json_response(response.content[0].text)
    except Exception:
        return {"error": "Parse failed"}