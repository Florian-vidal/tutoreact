// Composant ProductCategoryRow : affiche une ligne d'en-tête pour une catégorie de produits
// Props :
// - name : nom de la catégorie à afficher (ex: "Fruits", "Vegetables")
export function ProductCategoryRow({ name }) {
  return (
    // tr : ligne de tableau HTML
    // td : cellule de tableau
    // colSpan={2} : la cellule s'étend sur 2 colonnes (pour occuper toute la largeur du tableau)
    // <strong> : balise HTML pour mettre le texte en gras (bold)
    <tr>
      <td colSpan={2}>
        <strong>{name}</strong>
      </td>
    </tr>
  );
}
