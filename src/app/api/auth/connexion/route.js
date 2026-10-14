import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const { mail, motDePasse } = await request.json();
    if (!mail || !motDePasse) {
      return NextResponse.json(
        { message: "Tous les champs sont obligatoires." },
        { status: 400 },
      );
    }

    const mailPropre = mail.trim().toLowerCase();

    const [utilisateurs] = await pool.query(
      `SELECT utilisateurs.id_utilisateur, utilisateurs.motdepasse_hash, roles.nom_role
   FROM utilisateurs
   INNER JOIN roles ON roles.id_role = utilisateurs.id_role
   WHERE utilisateurs.mail_utilisateur = ?`,
      [mailPropre],
    );

    const utilisateur = utilisateurs[0];

    if (!utilisateur) {
      return NextResponse.json(
        { message: "E-mail ou mot de passe incorrect." },
        { status: 401 },
      );
    }
    const motDePasseCorrect = await bcrypt.compare(
      motDePasse,
      utilisateur.motdepasse_hash,
    );

    if (!motDePasseCorrect) {
      return NextResponse.json(
        { message: "E-mail ou mot de passe incorrect." },
        { status: 401 },
      );
    }
    const token = jwt.sign(
      {
        idUtilisateur: utilisateur.id_utilisateur,
        role: utilisateur.nom_role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    const reponse = NextResponse.json(
      { message: "Connexion réussie." },
      { status: 200 },
    );

    reponse.cookies.set({
      name: "session",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return reponse;
  } catch (erreur) {
    console.error("Erreur lors de la connexion :", erreur);

    return NextResponse.json(
      { message: "Une erreur serveur est survenue." },
      { status: 500 },
    );
  }
}
