// app/api/banorte/run-etl/route.ts
import { NextResponse } from "next/server";
import { spawn } from "child_process";
import path from "node:path";

function runCommand(
  cmd: string,
  args: string[],
  cwd: string
): Promise<{ code: number | null; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd });
    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    child.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    child.on("close", (code) => {
      resolve({ code, stdout, stderr });
    });
  });
}

export async function POST() {
  const basePath = process.env.ETL_BASE_PATH;
  if (!basePath) {
    return NextResponse.json(
      { error: "ETL_BASE_PATH not configured" },
      { status: 500 }
    );
  }

  try {
    const step1 = await runCommand("python", ["scripts/extract_inegi_csv.py"], basePath);
    const step2 = await runCommand(
      "python",
      ["-m", "src.banorte_etl.run_pipeline", "--input", "data/ca66_2018a.csv", "--dsn", "postgresql:///banorte"],
      basePath
    );

    return NextResponse.json({
      success: step1.code === 0 && step2.code === 0,
      steps: {
        extract: step1,
        pipeline: step2,
      },
    });
  } catch (err: any) {
    console.error("[/api/banorte/run-etl] error:", err);
    return NextResponse.json(
      { error: "Error running ETL pipeline" },
      { status: 500 }
    );
  }
}
