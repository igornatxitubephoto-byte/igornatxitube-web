import fs from "fs";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder") || "";
  const safeFolder = folder.replace(/\.\./g, "").replace(/^\/+/, "");
  const dirPath = path.join(process.cwd(), "public", "images", safeFolder);

  try {
    if (!fs.existsSync(dirPath)) {
      return NextResponse.json({ photos: [] });
    }
    const files = fs
      .readdirSync(dirPath)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    const photos = files.map((file) => `/images/${safeFolder}/${file}`);
    return NextResponse.json({ photos });
  } catch {
    return NextResponse.json({ photos: [] });
  }
}
