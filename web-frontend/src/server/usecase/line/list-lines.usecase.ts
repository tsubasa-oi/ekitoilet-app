import { findAllLines } from "@/server/infrastructure/repository/line.repository";
import { presentLines, type LineResponse } from "@/server/presenter/line.presenter";

export async function listLines(): Promise<LineResponse[]> {
  const lines = await findAllLines();
  return presentLines(lines);
}
