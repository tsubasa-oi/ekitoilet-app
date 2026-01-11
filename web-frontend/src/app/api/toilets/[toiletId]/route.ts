import { NextResponse } from "next/server";
import { getToiletDetail } from "@/server/usecase/toilet/get-toilet-detail.usecase";

type Params = {
  params: Promise<{ toiletId: string }>;
};

export async function GET(_request: Request, { params }: Params) {
  const { toiletId } = await params;
  const toilet = await getToiletDetail(toiletId);

  if (!toilet) {
    return NextResponse.json({ message: "トイレが見つかりません" }, { status: 404 });
  }

  return NextResponse.json(toilet);
}
