import {NextResponse, type NextRequest} from "next/server";
import {defaultLocale} from "@/i18n/routing";

export function GET(request: NextRequest) {
  const destination = request.nextUrl.clone();
  destination.pathname = `/${defaultLocale}`;
  return NextResponse.redirect(destination);
}
