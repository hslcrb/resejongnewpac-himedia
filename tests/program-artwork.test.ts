import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createHash } from "node:crypto";
import { applyProgramArtwork } from "../src/catalog/program-artwork.ts";
import { CATALOG_SNAPSHOT } from "../src/catalog/snapshot.ts";

test("all current programs have distinct available artwork, retaining the official Ilmu poster", () => {
    const files = CATALOG_SNAPSHOT.programs.map(program => program.image);
    assert.equal(files.length, new Set(files).size);
    const unique = new Set<string>();
    for (const program of CATALOG_SNAPSHOT.programs) {
        assert.ok(program.imageAlt, program.id);
        const data = readFileSync(new URL("../public/" + program.image, import.meta.url));
        if (program.image.endsWith(".webp")) {
            assert.equal(data.toString("ascii", 8, 12), "WEBP", program.id);
            assert.ok(data.length < 140_000, program.id);
        }
        unique.add(createHash("sha256").update(data).digest("hex"));
    }
    assert.equal(unique.size, files.length);
    assert.equal(CATALOG_SNAPSHOT.programs.find(program => program.id === "dance")?.image,
        "assets/images/official/ilmu-poster.jpg");
});

test("refresh applies editorial art only on known missing fields and preserves published artwork", () => {
    const source = {
        ...CATALOG_SNAPSHOT,
        programs: CATALOG_SNAPSHOT.programs.map(program =>
            program.id === "carmen" ? { ...program, image: "", imageAlt: "" } : program),
        homeFeatures: CATALOG_SNAPSHOT.homeFeatures.map(feature =>
            feature.id === "carmen" ? { ...feature, image: "", alt: "" } : feature),
    };
    const refreshed = applyProgramArtwork(source);
    assert.equal(source.programs.find(program => program.id === "carmen")?.image, "");
    assert.equal(refreshed.programs.find(program => program.id === "carmen")?.image,
        "assets/images/program-artwork/carmen.webp");
    assert.equal(refreshed.homeFeatures.find(feature => feature.id === "carmen")?.image,
        "program-artwork/carmen.webp");
    assert.equal(refreshed.homeFeatures.find(feature => feature.id === "dance")?.image,
        "official/ilmu-stage.jpg");
    const custom = { ...source.programs[0], image: "assets/images/official/uploaded.jpg" };
    assert.equal(applyProgramArtwork({ ...source, programs: [custom] }).programs[0], custom);
});
