import type { Line } from "@/server/domain/entity/line";

export type LineResponse = {
  lineId: string;
  name: string;
  nameEn: string | null;
};

export function presentLine(line: Line): LineResponse {
  return {
    lineId: line.lineId.toString(),
    name: line.name,
    nameEn: line.nameEn,
  };
}

export function presentLines(lines: Line[]): LineResponse[] {
  return lines.map(presentLine);
}
