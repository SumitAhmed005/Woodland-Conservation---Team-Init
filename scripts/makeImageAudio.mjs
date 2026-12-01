import fs from "fs";

const data = JSON.parse(fs.readFileSync("src/data/ecologydata.json", "utf8"));
const norm = (v) => v.toLowerCase().replace(/[()]/g, "").replace(/[^a-z0-9]/g, "");

const ids = [];
const rows = ["id,name,english_script"];
for (const [cat, list] of Object.entries(data.species_by_category)) {
  for (const name of list) {
    const id = `${cat}-${norm(name)}`;
    ids.push(id);
    rows.push(`${id},"${name}",`);
  }
}

const otherImages = [
  "home-banner",
  "gallery-1", "gallery-2", "gallery-3", "gallery-4", "gallery-5",
  "gallery-6", "gallery-7", "gallery-8", "gallery-9",
  "about-lakeshore", "about-exercise", "about-labyrinth", "about-telephone",
  "about-farmhouse", "about-historicwell", "about-donation",
  "about-churchsketch", "about-neighbour",
  "shop-jam",
  "map-overview",
];
otherImages.forEach((id) => {
  ids.push(id);
  rows.push(`${id},"",`);
});

const out = {};
for (const id of ids) {
  if (fs.existsSync(`public/audio/images/en/${id}.mp3`)) {
    out[id] = `/audio/images/en/${id}.mp3`;
  }
}
fs.writeFileSync("src/data/imageAudio.json", JSON.stringify(out, null, 2));
fs.writeFileSync("image-audio-scripts.csv", rows.join("\n"));
console.log(`${ids.length} images, ${Object.keys(out).length} clips found`);
