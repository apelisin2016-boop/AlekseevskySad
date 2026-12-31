import { telegram } from "@/lib/marketing";

export async function POST(request: Request) {
  return telegram(request);
}
