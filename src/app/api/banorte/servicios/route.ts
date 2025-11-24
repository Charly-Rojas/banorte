// app/api/banorte/servicios/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Servicio } from "@/models/Servicio";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const limit = Number(searchParams.get("limit") ?? "50");
  const offset = Number(searchParams.get("offset") ?? "0");

  try {
    const rows = await Servicio.findAll({
      limit,
      offset,
      order: [["period_start_date", "ASC"]],
    });

    return NextResponse.json(rows);
  } catch (err: any) {
    console.error("[/api/banorte/servicios] error:", err);
    return NextResponse.json(
      { error: "Error fetching servicios" },
      { status: 500 }
    );
  }
}
