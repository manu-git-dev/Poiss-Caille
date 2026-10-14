import styles from "./BoutonPrincipal.module.css";

export default function BoutonPrincipal({
  texte = "Ajouter au panier",
  type = "button",
  etat = "normal",
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={
        etat === "normal"
          ? styles["bouton-principal"]
          : styles["bouton-principal-desactive"]
      }
      disabled={etat !== "normal"}
    >
      <span>{texte}</span>
    </button>
  );
}
