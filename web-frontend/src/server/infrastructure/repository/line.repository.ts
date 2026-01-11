import { prisma } from "@/lib/db/prisma";
import type { Line } from "@/server/domain/entity/line";

export async function findAllLines(): Promise<Line[]> {
  return prisma.line.findMany({
    orderBy: { name: "asc" },
  });
}

export async function findLineById(lineId: bigint): Promise<Line | null> {
  return prisma.line.findUnique({
    where: { lineId },
  });
}
