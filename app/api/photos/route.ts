import fs from "fs";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

const PORTADA_ALIASES: Record<string, string> = {
  mariscadoresdelperu: "maza",
  iglesiasnorteetiopia: "cristortodox",
  elrocio: "rocio",
  tratadodelospirineos: "tratadopirine",
  kawahijen: "kawahijen",
  tengboche: "manirimdu",
  santiagotaquile: "taquile",
  chiaraje: "chariaje",
  cotabambas: "yawar",
};

const normalize = (str: string) =>
  str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^(sub)?portada/, "")
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]/g, "");

export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder") || "";
  const lang = req.nextUrl.searchParams.get("lang") || "es";
  const safeFolder = folder.replace(/\.\./g, "").replace(/^\/+/, "");
  const dirPath = path.join(process.cwd(), "public", "images", safeFolder);

  try {
    let photos: string[] = [];
    let text: string | null = null;

    if (fs.existsSync(dirPath)) {
      const files = fs
        .readdirSync(dirPath)
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !/^(sub)?portada/i.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

      photos = files.map((file) => encodeURI(`/images/${safeFolder}/${file}`));

      const textPath = path.join(dirPath, `text.${lang}.txt`);
      if (fs.existsSync(textPath)) {
        text = fs.readFileSync(textPath, "utf-8").trim();
      }
    }

    let cover: string | null = null;
    const rawSubName = path.posix.basename(safeFolder).toLowerCase().replace(/[^a-z0-9]/g, "");
    const searchKey = PORTADA_ALIASES[rawSubName] || rawSubName;

    const candidateParents = [
      path.posix.dirname(safeFolder),
      path.posix.dirname(path.posix.dirname(safeFolder)),
    ].filter((p) => p && p !== ".");

    for (const relParent of candidateParents) {
      const parentPath = path.join(process.cwd(), "public", "images", relParent);
      if (!fs.existsSync(parentPath)) continue;

      const parentPortadas = fs
        .readdirSync(parentPath)
        .filter((f) => /^portada.*\.(jpe?g|png|webp)$/i.test(f));

      const match = parentPortadas.find((f) => {
        const cleanFile = normalize(f);
        return cleanFile.includes(searchKey) || (cleanFile.length >= 4 && searchKey.includes(cleanFile));
      });

      if (match) {
        cover = encodeURI(`/images/${relParent}/${match}`);
        break;
      }
    }

    if (!cover) cover = photos[0] || null;

    return NextResponse.json({ photos, cover, text });
  } catch {
    return NextResponse.json({ photos: [], cover: null, text: null });
  }
}
