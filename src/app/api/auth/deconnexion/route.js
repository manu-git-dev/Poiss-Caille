import { NextResponse } from "next/server";

export async function POST() {
  const reponse = NextResponse.json(
    { message: "Déconnexion réussie." },
    { status: 200 },
  );

  reponse.cookies.set({
    name: "session",
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return reponse;
}
