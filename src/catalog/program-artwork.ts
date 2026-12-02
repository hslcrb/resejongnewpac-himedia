import type { CatalogSnapshot } from "./types.ts";

const BASE = "assets/images/program-artwork/";
const graphics: Readonly<Record<string, string>> = Object.freeze({
    academy: "푸른 공연장에 비친 악보와 피아노",
    "art-class": "흙빛 화폭 위에 펼친 색과 붓",
    "art-goods": "선명한 원색으로 배치한 공예품",
    autumn: "가을빛이 겹치는 도시와 아치",
    ballet: "옅은 보라와 녹색 조명을 받는 무용수",
    carmen: "어둠 속에서 펼쳐진 붉은 천",
    "chamber-autumn": "앰버색 빛을 받는 첼로의 곡면",
    choral: "둥근 조명 주위에 선 합창단 실루엣",
    "everyone-classic": "밝은 색면과 피아노 건반의 기하학",
    hypnosis: "짙은 검정 위에 흐르는 초록 파동",
    light: "유리 프리즘을 가르는 푸른 빛줄기",
    sumire: "연보라색 거울과 오래된 미용실",
    tour: "커튼 너머에 놓인 따뜻한 무대 출입구",
    winter: "한겨울 밤을 닮은 은빛과 짙은 푸른 능선",
});

function graphic(id: string) {
    return Object.hasOwn(graphics, id) ? graphics[id] : undefined;
}

// Preserve publisher-supplied art. Only artwork-less programs get editorial illustrations.
export function applyProgramArtwork(catalog: CatalogSnapshot): CatalogSnapshot {
    return {
        ...catalog,
        programs: catalog.programs.map(program => {
            const alt = graphic(program.id);
            if (program.image?.trim() || !alt) return program;
            return { ...program, image: BASE + program.id + ".webp", imageAlt: alt };
        }),
        homeFeatures: catalog.homeFeatures.map(feature => {
            const alt = graphic(feature.id);
            if (feature.image?.trim() || !alt) return feature;
            return {
                ...feature,
                image: "program-artwork/" + feature.id + ".webp",
                alt,
            };
        }),
    };
}
