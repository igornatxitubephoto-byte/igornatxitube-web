import fs from "fs";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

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
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !/^portada/i.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

      photos = files.map((file) => `/images/${safeFolder}/${file}`);

      const textPath = path.join(dirPath, `text.${lang}.txt`);
      if (fs.existsSync(textPath)) {
        text = fs.readFileSync(textPath, "utf-8").trim();
      }
    }

    // Buscar PORTADA en la carpeta padre que coincida con el nombre de esta subcarpeta
    let cover: string | null = null;
    const parentRel = path.posix.dirname(safeFolder);
    const subName = path.posix.basename(safeFolder).toLowerCase().replace(/[^a-z0-9]/g, "");
    const parentPath = path.join(process.cwd(), "public", "images", parentRel);

    if (fs.existsSync(parentPath)) {
      const parentPortadas = fs
        .readdirSync(parentPath)
        .filter((f) => /^portada.*\.(jpe?g|png|webp)$/i.test(f));

      const match = parentPortadas.find((f) =>
        f.toLowerCase().replace(/^portada/, "").replace(/\.[^.]+$/, "").replace(/[^a-z0-9]/g, "").includes(subName)
      );
      if (match) {
        cover = `/images/${parentRel}/${match}`;
      }
    }

    if (!cover) cover = photos[0] || null;

    return NextResponse.json({ photos, cover, text });
  } catch {
    return NextResponse.json({ photos: [], cover: null, text: null });
  }
}
