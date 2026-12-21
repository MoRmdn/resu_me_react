// Precomputes the garment-label text embeddings for public/demo/mirror/labels.json.
// The demo only downloads MobileCLIP's vision model; the labels are compared as vectors.
// Transformers.js is not a dependency of this repo, so run it from a scratch folder:
//   mkdir /tmp/mirror && cd /tmp/mirror && npm init -y && npm i @huggingface/transformers@3.8.1
//   cp <repo>/scripts/demo/mirror-labels.mjs . && node mirror-labels.mjs <repo>/public/demo/mirror/labels.json

import { AutoTokenizer, CLIPTextModelWithProjection, env } from "@huggingface/transformers";
import { writeFileSync } from "node:fs";

// Every class is a list of phrases; each phrase is run through every template of
// its group, and the class vector is the normalised mean of all of them.
const WEAR = ["a photo of {}", "a product photo of {}", "{} on a white background",
  "{} hanging on a hanger", "{} laid flat on a bed", "a person wearing {}", "a close-up photo of {}"];
const PLAIN = ["a photo of {}", "{}"];

const groups = {
  type: { templates: WEAR, classes: {
    tshirt:   ["a t-shirt", "a short-sleeve tee shirt", "a crew neck t-shirt"],
    shirt:    ["a button-up shirt", "a collared dress shirt", "a long-sleeve button-down shirt"],
    polo:     ["a polo shirt"],
    blouse:   ["a women's blouse", "a silk blouse"],
    hoodie:   ["a hoodie", "a hooded sweatshirt"],
    sweater:  ["a knit sweater", "a wool jumper", "a cardigan"],
    jacket:   ["a jacket", "a denim jacket", "a leather jacket", "a puffer jacket", "a bomber jacket"],
    blazer:   ["a blazer", "a suit jacket"],
    coat:     ["a long coat", "a trench coat", "an overcoat"],
    dress:    ["a dress", "an evening dress", "a summer dress", "a midi dress"],
    abaya:    ["an abaya", "a long loose black robe worn by Arab women", "a modest full-length abaya"],
    thobe:    ["a thobe", "a dishdasha", "a long ankle-length robe worn by Arab men"],
    jeans:    ["jeans", "blue denim pants", "a pair of jeans"],
    trousers: ["trousers", "chino pants", "tailored dress pants"],
    joggers:  ["sweatpants", "jogger pants", "track pants"],
    skirt:    ["a skirt", "a pleated skirt", "a maxi skirt", "a mini skirt"],
    shorts:   ["shorts", "a pair of shorts"],
    shoes:    ["sneakers", "a pair of shoes", "boots", "sandals"],
    bag:      ["a handbag", "a backpack", "a purse"],
  }},
  other: { templates: PLAIN, classes: {
    face:  ["a person's face", "a selfie"],
    scene: ["a landscape", "a city street", "a room interior"],
    food:  ["food on a plate"],
    text:  ["a screenshot of text", "a document"],
    thing: ["an animal", "a car", "a phone", "furniture"],
  }},
  pattern: { templates: ["a photo of {}", "{}"], classes: {
    solid:   ["a plain solid-color garment", "plain fabric with no pattern"],
    striped: ["a striped garment", "clothing with stripes"],
    plaid:   ["a plaid checked garment", "tartan check fabric"],
    floral:  ["a floral print garment", "fabric with a flower pattern"],
    dots:    ["a polka dot garment"],
    graphic: ["clothing with a printed graphic or logo", "a t-shirt with a big print on it"],
  }},
  style: { templates: ["a photo of {}", "{}"], classes: {
    casual:      ["casual everyday clothing"],
    formal:      ["formal elegant office clothing", "smart business wear"],
    sport:       ["sportswear", "athletic gym clothing"],
    traditional: ["traditional modest Arab clothing"],
    evening:     ["evening party wear", "glamorous occasion outfit"],
  }},
  season: { templates: ["a photo of {}", "{}"], classes: {
    summer: ["lightweight summer clothing made of thin breathable fabric"],
    winter: ["warm winter clothing made of thick fabric"],
    mid:    ["a light layer for spring and autumn"],
  }},
};

if (process.argv[3]) env.cacheDir = process.argv[3];
const id = "Xenova/mobileclip_s0";
const tok = await AutoTokenizer.from_pretrained(id);
const model = await CLIPTextModelWithProjection.from_pretrained(id, { dtype: "fp32" });
const out = { model: id, dim: 0, groups: {} };
for (const [g, { templates, classes }] of Object.entries(groups)) {
  out.groups[g] = [];
  for (const [cls, phrases] of Object.entries(classes)) {
    const texts = phrases.flatMap(p => templates.map(t => t.replace("{}", p)));
    const { text_embeds } = await model(tok(texts, { padding: "max_length", truncation: true }));
    const rows = text_embeds.normalize().tolist();
    const mean = rows[0].map((_, i) => rows.reduce((s, r) => s + r[i], 0) / rows.length);
    const n = Math.hypot(...mean);
    const v = Float32Array.from(mean.map(x => x / n));
    out.dim = v.length;
    out.groups[g].push({ id: cls, v: Buffer.from(v.buffer).toString("base64") });
  }
}
writeFileSync(process.argv[2], JSON.stringify(out));
console.log("dim", out.dim, Object.fromEntries(Object.entries(out.groups).map(([k, v]) => [k, v.length])));
