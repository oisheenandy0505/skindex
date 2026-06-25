INGREDIENT_KNOWLEDGE = [
    {
        "name": "Hyaluronic Acid",
        "aliases": ["sodium hyaluronate", "hyaluronan"],
        "function": "Humectant that draws moisture into the skin. Can hold up to 1000x its weight in water.",
        "good_for": ["dry skin", "all skin types", "dehydrated skin"],
        "avoid_if": ["in very dry climates without a sealant — it can pull moisture from skin instead of air"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "One of the most well-researched and effective hydrating ingredients."
    },
    {
        "name": "Glycerin",
        "aliases": ["glycerol", "glycerine"],
        "function": "Humectant that attracts water to the skin surface. Very gentle and effective.",
        "good_for": ["all skin types", "sensitive skin", "dry skin"],
        "avoid_if": [],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Underrated workhorse ingredient. Inexpensive and highly effective."
    },

    {
        "name": "Dimethicone",
        "aliases": ["polydimethylsiloxane", "cyclomethicone", "cyclopentasiloxane"],
        "function": "Silicone-based emollient that smooths skin texture and acts as a barrier.",
        "good_for": ["dry skin", "as a makeup primer base"],
        "avoid_if": ["acne-prone skin — can trap debris in pores for some people"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Safe and effective but controversial for acne-prone skin. Not inherently comedogenic but can be occlusive."
    },
    {
        "name": "Squalane",
        "aliases": ["hydrogenated olive oil squalane", "sugarcane squalane"],
        "function": "Lightweight emollient oil that mimics skin's natural sebum. Stabilized form of squalene.",
        "good_for": ["all skin types", "oily skin", "acne-prone skin", "sensitive skin"],
        "avoid_if": [],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "One of the best oils for acne-prone skin. Non-comedogenic and anti-inflammatory."
    },
    {
        "name": "Shea Butter",
        "aliases": ["butyrospermum parkii butter", "butyrospermum parkii"],
        "function": "Rich emollient that softens and protects skin. High in fatty acids.",
        "good_for": ["dry skin", "eczema", "body use"],
        "avoid_if": ["acne-prone facial skin — comedogenic rating of 0-2, varies by person"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Great for body, potentially pore-clogging for some on the face."
    },

    {
        "name": "Niacinamide",
        "aliases": ["nicotinamide", "vitamin b3"],
        "function": "Multi-tasking active: reduces pores, evens skin tone, strengthens barrier, reduces inflammation.",
        "good_for": ["oily skin", "acne-prone skin", "hyperpigmentation", "large pores", "redness"],
        "avoid_if": ["combining with high-concentration Vitamin C (can cause flushing at high doses)"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "One of the most versatile and well-tolerated actives. 2-10% is the effective range."
    },
    {
        "name": "Retinol",
        "aliases": ["vitamin a", "retinyl palmitate", "retinaldehyde", "retinal", "tretinoin"],
        "function": "Vitamin A derivative that accelerates cell turnover, reduces fine lines, and treats acne.",
        "good_for": ["anti-aging", "acne", "hyperpigmentation"],
        "avoid_if": ["pregnancy", "combining with AHAs/BHAs without buffer", "sensitive skin without slow introduction"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": True,
        "notes": "Gold standard anti-aging ingredient but requires careful introduction. Always wear SPF when using."
    },
    {
        "name": "Vitamin C",
        "aliases": ["ascorbic acid", "l-ascorbic acid", "sodium ascorbyl phosphate", "ascorbyl glucoside", "magnesium ascorbyl phosphate"],
        "function": "Antioxidant that brightens skin, fades dark spots, and boosts collagen production.",
        "good_for": ["hyperpigmentation", "dull skin", "anti-aging", "UV damage"],
        "avoid_if": ["combining with niacinamide at high concentrations", "niacinamide (can cause temporary flushing)"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": True,
        "notes": "L-ascorbic acid is most potent but least stable. Derivative forms are gentler but less effective."
    },
    {
        "name": "Salicylic Acid",
        "aliases": ["bha", "beta hydroxy acid", "willow bark extract", "2% salicylic acid"],
        "function": "Oil-soluble exfoliant that penetrates pores to dissolve excess sebum and dead skin cells.",
        "good_for": ["acne", "blackheads", "oily skin", "clogged pores"],
        "avoid_if": ["aspirin allergy", "dry or sensitive skin without moisturizer", "pregnancy at high concentrations"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": True,
        "notes": "Best BHA for acne. Works inside the pore, not just on the surface."
    },
    {
        "name": "Glycolic Acid",
        "aliases": ["aha", "alpha hydroxy acid", "glycolic"],
        "function": "Water-soluble exfoliant that dissolves the bonds between dead skin cells, revealing brighter skin.",
        "good_for": ["dull skin", "uneven texture", "hyperpigmentation", "anti-aging"],
        "avoid_if": ["sensitive skin", "combining with retinol without buffer", "without SPF"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": True,
        "notes": "Smallest AHA molecule = most effective but most irritating. Start low and slow."
    },
    {
        "name": "Lactic Acid",
        "aliases": ["aha", "alpha hydroxy acid"],
        "function": "Gentler AHA exfoliant that also acts as a humectant. Good for sensitive skin.",
        "good_for": ["sensitive skin", "dry skin", "mild exfoliation", "texture"],
        "avoid_if": ["without SPF", "combining with retinol without buffer"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Best AHA for beginners or sensitive skin. Also hydrating unlike glycolic."
    },

    {
        "name": "Phenoxyethanol",
        "aliases": [],
        "function": "Broad-spectrum preservative that keeps products from growing bacteria and mold.",
        "good_for": ["product safety — necessary in water-based products"],
        "avoid_if": ["some sensitive individuals report irritation at high concentrations"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Safe and effective preservative. Fear around it is largely unfounded at normal concentrations."
    },
    {
        "name": "Parabens",
        "aliases": ["methylparaben", "propylparaben", "butylparaben", "ethylparaben"],
        "function": "Preservative family that prevents microbial growth in cosmetics.",
        "good_for": ["product preservation"],
        "avoid_if": ["personal preference — some avoid due to endocrine disruption concerns, though evidence is limited at cosmetic doses"],
        "greenwashing": False,
        "hormonal_acne_trigger": True,
        "irritant": False,
        "notes": "Controversial but considered safe by most regulatory bodies at approved concentrations. The 'paraben-free' claim is often marketing."
    },

    {
        "name": "Natural",
        "aliases": ["all-natural", "100% natural"],
        "function": "Marketing term with no regulated definition in cosmetics.",
        "good_for": [],
        "avoid_if": [],
        "greenwashing": True,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Means nothing legally. Poison ivy is natural. Many synthetic ingredients are safer and more effective than natural alternatives."
    },
    {
        "name": "Clean",
        "aliases": ["clean beauty", "clean formula"],
        "function": "Marketing term. No regulated definition. Usually means 'free from a brand's own list of excluded ingredients.'",
        "good_for": [],
        "avoid_if": [],
        "greenwashing": True,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Every brand defines 'clean' differently. Often used to imply unsafe alternatives exist when they don't."
    },
    {
        "name": "Non-Toxic",
        "aliases": ["toxin-free", "free from toxins"],
        "function": "Marketing term implying other products are toxic. Has no scientific or regulatory basis in cosmetics.",
        "good_for": [],
        "avoid_if": [],
        "greenwashing": True,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "All ingredients are toxic at some dose. This is a fear-based marketing term, not a meaningful claim."
    },
    {
        "name": "Fragrance",
        "aliases": ["parfum", "fragrance blend", "natural fragrance", "essential oils"],
        "function": "Catch-all term for scent ingredients. Can contain hundreds of undisclosed chemicals.",
        "good_for": ["sensory experience"],
        "avoid_if": ["sensitive skin", "eczema", "rosacea", "hormonal acne — many fragrance components are irritants or potential hormone disruptors"],
        "greenwashing": False,
        "hormonal_acne_trigger": True,
        "irritant": True,
        "notes": "The single biggest cause of cosmetic contact dermatitis. 'Natural fragrance' is not safer than synthetic — both can irritate."
    },

    {
        "name": "Zinc Oxide",
        "aliases": ["z-cote", "non-nano zinc oxide"],
        "function": "Physical/mineral UV filter that sits on top of skin and deflects UVA and UVB rays.",
        "good_for": ["sensitive skin", "acne-prone skin", "rosacea", "reef-safe preference"],
        "avoid_if": ["tinted formulas can leave white cast on deeper skin tones"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Gentlest sunscreen option. Also anti-inflammatory and good for acne."
    },
    {
        "name": "Oxybenzone",
        "aliases": ["benzophenone-3"],
        "function": "Chemical UV filter that absorbs UV radiation.",
        "good_for": ["UV protection"],
        "avoid_if": ["sensitive skin", "hormone concerns — classified as potential endocrine disruptor", "reef-safe preference"],
        "greenwashing": False,
        "hormonal_acne_trigger": True,
        "irritant": True,
        "notes": "Effective but one of the more controversial sunscreen chemicals. Banned in some locations for reef damage."
    },

    {
        "name": "Coconut Oil",
        "aliases": ["cocos nucifera oil"],
        "function": "Emollient and occlusive oil from coconut.",
        "good_for": ["body moisturization", "hair"],
        "avoid_if": ["acne-prone facial skin — comedogenic rating of 4/5", "oily skin"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Widely marketed as a miracle ingredient but highly comedogenic. Great for body and hair, risky on acne-prone faces."
    },
    {
        "name": "Isopropyl Myristate",
        "aliases": ["isopropyl palmitate", "isopropyl isostearate"],
        "function": "Emollient that improves product spreadability and gives a dry, non-greasy feel.",
        "good_for": ["product texture"],
        "avoid_if": ["acne-prone skin — one of the most comedogenic ingredients"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "High comedogenic rating. Often hidden in otherwise 'clean' or lightweight formulas."
    },

    {
        "name": "Ceramides",
        "aliases": ["ceramide np", "ceramide ap", "ceramide eop", "ceramide ng", "phytosphingosine"],
        "function": "Lipids naturally found in skin that form the barrier and prevent moisture loss.",
        "good_for": ["dry skin", "eczema", "sensitive skin", "barrier repair", "all skin types"],
        "avoid_if": [],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "Essential for barrier health. Look for multiple ceramide types together for best results."
    },
    {
        "name": "Centella Asiatica",
        "aliases": ["cica", "gotu kola", "madecassoside", "asiaticoside", "centella extract"],
        "function": "Plant extract with anti-inflammatory, wound-healing, and barrier-repair properties.",
        "good_for": ["sensitive skin", "redness", "rosacea", "post-acne healing", "barrier repair"],
        "avoid_if": [],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": False,
        "notes": "One of the most evidence-backed soothing ingredients. Very well tolerated."
    },

    {
        "name": "Benzoyl Peroxide",
        "aliases": ["bp", "bpo", "benzoyl"],
        "function": "Antibacterial that kills acne-causing bacteria (C. acnes) on and in the skin.",
        "good_for": ["inflammatory acne", "pustules", "cystic acne"],
        "avoid_if": ["combining with retinol — deactivates it", "combining with vitamin C — oxidizes it", "sensitive or dry skin without moisturizer"],
        "greenwashing": False,
        "hormonal_acne_trigger": False,
        "irritant": True,
        "notes": "Very effective for bacterial acne but can be drying and bleaches fabric. Do not layer with retinol or vitamin C."
    },
]

CONFLICT_PAIRS = [
    {
        "ingredients": ["retinol", "benzoyl peroxide"],
        "issue": "Benzoyl peroxide oxidizes and deactivates retinol, making both less effective.",
        "severity": "high"
    },
    {
        "ingredients": ["vitamin c", "niacinamide"],
        "issue": "At high concentrations, these can form a complex that causes temporary skin flushing. At typical product concentrations this is usually fine, but worth noting.",
        "severity": "low"
    },
    {
        "ingredients": ["retinol", "glycolic acid"],
        "issue": "Using both together can cause significant irritation and over-exfoliation. Alternate use or use with a buffer.",
        "severity": "high"
    },
    {
        "ingredients": ["retinol", "salicylic acid"],
        "issue": "Both are exfoliating and can cause significant irritation and barrier damage when used together.",
        "severity": "high"
    },
    {
        "ingredients": ["vitamin c", "benzoyl peroxide"],
        "issue": "Benzoyl peroxide oxidizes Vitamin C, degrading it and reducing its effectiveness.",
        "severity": "high"
    },
    {
        "ingredients": ["aha", "pha"],
        "issue": "Combining multiple exfoliating acids can disrupt the skin barrier and cause irritation.",
        "severity": "medium"
    },
]