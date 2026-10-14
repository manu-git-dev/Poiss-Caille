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

    const [roles] = await pool.query(
      "SELECT id_role FROM roles WHERE nom_role = ?",
      ["client"],
    );

    const roleClient = roles[0];

    if (!roleClient) {
      throw new Error("Le rôle client est introuvable.");
    }

    const [resultat] = await pool.query(
      `INSERT INTO utilisateurs
        (prenom_utilisateur, nom_utilisateur, mail_utilisateur, motdepasse_hash, date_creation_utilisateur, id_role)
       VALUES (?, ?, ?, ?, NOW(), ?)`,
      [
        prenom.trim(),
        nom.trim(),
        mailPropre,
        motDePasseHash,
        roleClient.id_role,
      ],
    );

    return NextResponse.json(
      {
        message: "Compte créé avec succès.",
        idUtilisateur: resultat.insertId,
      },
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
