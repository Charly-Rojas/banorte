// app/api/banorte/metrics/route.ts
import { NextResponse } from "next/server";
import sequelize from "@/lib/sequelize";

export async function GET() {
  try {
    const [rows] = await sequelize.query<{
      total_rows: number;
      min_date: string;
      max_date: string;
      min_year: number;
      max_year: number;
    }[]>(`
      SELECT
        COUNT(*) AS total_rows,
        MIN(period_start_date) AS min_date,
        MAX(period_start_date) AS max_date,
        MIN(year) AS min_year,
        MAX(year) AS max_year
      FROM public.servicios
    `);

    return NextResponse.json(rows[0]);
  } catch (err: any) {
    console.error("[/api/banorte/metrics] error:", err);
    return NextResponse.json(
      { error: "Error fetching metrics" },
      { status: 500 }
    );
  }
}
