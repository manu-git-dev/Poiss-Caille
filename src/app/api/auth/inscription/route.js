import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";

export async function POST(request) {
  try {
    const { prenom, nom, mail, motDePasse } = await request.json();

    if (!prenom || !nom || !mail || !motDePasse) {
      return NextResponse.json(
        { message: "Tous les champs sont obligatoires." },
        { status: 400 },
      );
    }

    const mailPropre = mail.trim().toLowerCase();
    const nomPropre = nom.trim();
    const prenomPropre = prenom.trim();

    if (!prenomPropre || !nomPropre || !mailPropre || !motDePasse.trim()) {
      return NextResponse.json(
        {
          message: "Les champs ne doivent pas contenir uniquement des espaces.",
        },
        { status: 400 },
      );
    }

    const formatMailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatMailValide.test(mailPropre)) {
      return NextResponse.json(
        { message: "L'adresse e-mail n'est pas valide." },
        { status: 400 },
      );
    }
    if (motDePasse.length < 8) {
      return NextResponse.json(
        { message: "Le mot de passe doit contenir au moins 8 caractères." },
        { status: 400 },
      );
    }

    const [utilisateursExistants] = await pool.query(
      "SELECT id_utilisateur FROM utilisateurs WHERE mail_utilisateur = ?",
      [mailPropre],
    );

    if (utilisateursExistants.length > 0) {
      return NextResponse.json(
        { message: "Cette adresse e-mail est déjà utilisée." },
        { status: 409 },
      );
    }

    const motDePasseHash = await bcrypt.hash(motDePasse, 12);

    await pool.query(
      `INSERT INTO utilisateurs
        (prenom_utilisateur, nom_utilisateur, mail_utilisateur, motdepasse_hash, date_creation_utilisateur, id_role)
       VALUES (?, ?, ?, ?, NOW(), ?)`,
      [prenomPropre, nomPropre, mailPropre, motDePasseHash, 1],
    );

    return NextResponse.json(
      { message: "Compte créé avec succès." },
      { status: 201 },
    );
  } catch (erreur) {
    console.error("Erreur lors de l'inscription :", erreur);

    return NextResponse.json(
      { message: "Une erreur serveur est survenue." },
      { status: 500 },
    );
  }
}
