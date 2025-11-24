// app/api/banorte/logs/route.ts
import { NextResponse } from "next/server";
import fs from "node:fs/promises";

export async function GET() {
  const logPath = process.env.ETL_LOG_FILE;
  if (!logPath) {
    return NextResponse.json(
      { error: "ETL_LOG_FILE not configured" },
      { status: 500 }
    );
  }

  try {
    const content = await fs.readFile(logPath, "utf8");
    const lines = content.split("\n");
    const lastLines = lines.slice(-200); // últimas 200 líneas

    return NextResponse.json({
      lines: lastLines,
    });
  } catch (err: any) {
    console.error("[/api/banorte/logs] error:", err);
    return NextResponse.json(
      { error: "Error reading log file" },
      { status: 500 }
    );
  }
}
