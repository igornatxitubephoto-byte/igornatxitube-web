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
      return NextResponse.json({ photos: [], text: null });
    }
    const files = fs
      .readdirSync(dirPath)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    const photos = files.map((file) => `/images/${safeFolder}/${file}`);

    let text: string | null = null;
    const textPath = path.join(dirPath, `text.${lang}.txt`);
    if (fs.existsSync(textPath)) {
      text = fs.readFileSync(textPath, "utf-8").trim();
    }

    return NextResponse.json({ photos, text });
  } catch {
    return NextResponse.json({ photos: [], text: null });
  }
}
