import { NextResponse } from "next/server";
import { listLines } from "@/server/usecase/line/list-lines.usecase";

export async function GET() {
  const lines = await listLines();
  return NextResponse.json(lines);
}
