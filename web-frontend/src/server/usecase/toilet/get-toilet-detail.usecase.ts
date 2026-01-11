import { findToiletById } from "@/server/infrastructure/repository/toilet.repository";
import {
  presentToiletDetail,
  type ToiletDetailResponse,
} from "@/server/presenter/toilet.presenter";

export async function getToiletDetail(
  toiletId: string
): Promise<ToiletDetailResponse | null> {
  const toilet = await findToiletById(BigInt(toiletId));
  if (!toilet) return null;

  return presentToiletDetail(toilet);
}
