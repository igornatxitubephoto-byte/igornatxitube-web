import fs from "fs";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder") || "";
  const lang = req.nextUrl.searchParams.get("lang") || "es";
  const safeFolder = folder.replace(/\.\./g, "").replace(/^\/+/, "");
  const dirPath = path.join(process.cwd(), "public", "images", safeFolder);

  try {
    if (!fs.existsSync(dirPath)) {
      return NextResponse.json({ photos: [], cover: null, text: null });
    }

    const allImages = fs
      .readdirSync(dirPath)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    const coverFile = allImages.find((f) => /^portada/i.test(f));
    const galleryFiles = allImages.filter((f) => !/^portada/i.test(f));

    const photos = galleryFiles.map((file) => `/images/${safeFolder}/${file}`);
    const cover = coverFile
      ? `/images/${safeFolder}/${coverFile}`
      : photos[0] || null;

    let text: string | null = null;
    const textPath = path.join(dirPath, `text.${lang}.txt`);
    if (fs.existsSync(textPath)) {
      text = fs.readFileSync(textPath, "utf-8").trim();
    }

    return NextResponse.json({ photos, cover, text });
  } catch {
    return NextResponse.json({ photos: [], cover: null, text: null });
  }
}
