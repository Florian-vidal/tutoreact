// Composant ProductRow : affiche une ligne de produit dans un tableau
// Props :
// - product : objet contenant les informations du produit (name, price, stocked, etc.)
export function ProductRow({ product }) {
  // Condition ternaire : si le produit est en stock (stocked === true)
  // style reste undefined (pas de style spécial)
  // Sinon, on applique un style avec la couleur rouge pour indiquer qu'il n'est pas en stock
  // Syntaxe : condition ? valeurSiVrai : valeurSiFaux
  const style = product.stocked ? undefined : { color: "red" };

  return (
    // tr : élément HTML pour une ligne de tableau (table row)
    // td : élément HTML pour une cellule de tableau (table data)
    <tr>
      {/* 
        style={style} : application d'un style inline
        Si style est undefined, aucun style n'est appliqué
        Si style est {color: "red"}, le texte sera en rouge
      */}
      <td style={style}>{product.name}</td>
      <td>{product.price}</td>
    </tr>
  );
}
