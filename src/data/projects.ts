export type ProjectMedia = {
  src: string;
  kind: "image" | "video";
  alt: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  coverSrc: string;
  media: ProjectMedia[];
};

type ProjectMeta = {
  title: string;
  category: string;
  description: string;
  coverIndex?: number;
};

const PROJECT_META: Record<string, ProjectMeta> = {
  atmosphere: {
    title: "Luxe Atmosphere",
    category: "Event Lawn & Living Wall",
    description:
      "Expansive manicured lawn paired with a vibrant vertical bio-wall, sculpted courtyard planters, and ongoing horticultural maintenance designed to keep the venue lush through every season.",
    coverIndex: 2,
  },
  pelicanpub: {
    title: "Pelican Pub",
    category: "Hospitality Water Feature",
    description:
      "Natural boulder waterfall and pebble-lined stream woven through layered tropical planting, bringing cool movement, mossy textures, and garden serenity to a lively hospitality space.",
    coverIndex: 3,
  },
  sapa: {
    title: "SAPA",
    category: "Reflection Pond & Wetland",
    description:
      "Tranquil aquatic pond styled with floating lily pads, sculptural waterside foliage, and crisp stone edging—crafted as a calm, living focal point that mirrors sky and greenery.",
  },
  indus: {
    title: "Indus",
    category: "Courtyard Seating & Softscape",
    description:
      "Multi-level modern courtyard centered around a curved timber-and-steel bench nestled within dense tropical beds, blending architectural lines with shaded green pockets.",
  },
  sankalp: {
    title: "Sankalp",
    category: "Poolside Planting & Borders",
    description:
      "Layered tropical borders framing a poolside stone terrace, balancing hardy foliage textures and clean architectural edges for effortless year-round appeal.",
  },
  grandseran: {
    title: "Grand Serene",
    category: "Driveway & Entry Landscape",
    description:
      "Welcoming stone-paved driveway lined with sculpted concrete planters, trailing groundcover, and fan palms that give the entrance a refined, resort-like rhythm.",
  },
  roys: {
    title: "Roy's",
    category: "Courtyard Pergola & Dining",
    description:
      "Shaded open-air dining pergola softened by hanging planters, warm pathway bollards, and surrounding garden beds built for relaxed evening gatherings.",
  },
  charkos: {
    title: "Charkos",
    category: "Terrace & Planter Styling",
    description:
      "Curated composition of oversized ceramic and terracotta planters featuring fiddle-leaf figs, structured foliage, and lush courtyard accents.",
  },
  indpro: {
    title: "INDPRO",
    category: "Biophilic Workspace",
    description:
      "Indoor plant styling tailored to bright office interiors—pairing air-purifying greenery and refined planters to soften reception areas and everyday workspaces.",
  },
  sjr: {
    title: "SJR",
    category: "Campus Plaza & Palms",
    description:
      "Large-scale outdoor campus landscape anchored by towering palms, reflective water channels, shaded pergolas, and structured planting beds.",
  },
};

const VIDEO_EXT = /\.(mp4|mov|webm)$/i;

const rawAssets = import.meta.glob<string>(
  "../components/projects/**/*.{jpg,jpeg,png,webp,mp4,mov,JPG,JPEG,PNG,WEBP,MP4,MOV}",
  { eager: true, import: "default" },
);

const prettifyFolder = (folder: string) =>
  folder
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();

const grouped = new Map<string, Array<{ filePath: string; src: string }>>();

for (const [filePath, src] of Object.entries(rawAssets)) {
  const match = filePath.match(/\/projects\/([^/]+)\/(.+)$/);
  if (!match) continue;
  const [, folder] = match;
  const list = grouped.get(folder) ?? [];
  list.push({ filePath, src });
  grouped.set(folder, list);
}

const ORDERED_KEYS = Object.keys(PROJECT_META);

export const projects: ProjectItem[] = Array.from(grouped.entries())
  .sort(([a], [b]) => {
    const ia = ORDERED_KEYS.indexOf(a.toLowerCase());
    const ib = ORDERED_KEYS.indexOf(b.toLowerCase());
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  })
  .map(([folder, entries]) => {
    const key = folder.toLowerCase();
    const meta = PROJECT_META[key] ?? {
      title: prettifyFolder(folder),
      category: "Landscape Project",
      description: `Selected landscape design and planting photography from the ${prettifyFolder(folder)} project by Seasons Landscapers.`,
    };
    const sorted = [...entries].sort((a, b) => a.filePath.localeCompare(b.filePath));
    const images = sorted.filter((e) => !VIDEO_EXT.test(e.filePath));
    const videos = sorted.filter((e) => VIDEO_EXT.test(e.filePath));
    const orderedMedia: ProjectMedia[] = [
      ...images.map((e, i) => ({
        src: e.src,
        kind: "image" as const,
        alt: `${meta.title} landscape photo ${i + 1}`,
      })),
      ...videos.map((e, i) => ({
        src: e.src,
        kind: "video" as const,
        alt: `${meta.title} project walkthrough video ${i + 1}`,
      })),
    ];

    // Prefer chosen image cover so carousel slides always display a crisp photo.
    const coverIdx =
      meta.coverIndex !== undefined && meta.coverIndex < images.length
        ? meta.coverIndex
        : 0;
    const coverSrc = images[coverIdx]?.src ?? orderedMedia[0]?.src ?? "";

    // Put the cover image first inside the modal gallery for continuity when clicked.
    const modalMedia =
      images.length > 1 && coverIdx > 0
        ? [
            orderedMedia[coverIdx],
            ...orderedMedia.slice(0, coverIdx),
            ...orderedMedia.slice(coverIdx + 1),
          ]
        : orderedMedia;

    return {
      id: key,
      title: meta.title,
      category: meta.category,
      description: meta.description,
      coverSrc,
      media: modalMedia,
    };
  })
  .filter((project) => project.media.length > 0);
