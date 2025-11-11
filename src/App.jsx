// Import des composants réutilisables créés dans le projet
// Ces composants sont importés depuis leurs fichiers respectifs
import { Checkbox } from "./components/forms/checkbox";
import { Input } from "./components/forms/input";
import { ProductCategoryRow } from "./components/products/productCategoryRow";
import { ProductRow } from "./components/products/ProductRow";

// Import du hook useState de React
// useState permet de gérer l'état (les données qui changent) dans un composant
import { useState } from "react";

// Tableau de produits : données statiques (constantes) de l'application
// Chaque produit est un objet avec :
// - category : catégorie du produit (Fruits ou Vegetables)
// - price : prix du produit
// - stocked : booléen indiquant si le produit est en stock (true) ou non (false)
// - name : nom du produit
const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];

// Composant principal App : point d'entrée de l'application
function App() {
  // useState : hook React pour gérer l'état
  // Syntaxe : const [valeur, setValeur] = useState(valeurInitiale)
  //
  // showStockedOnly : état booléen pour savoir si on affiche uniquement les produits en stock
  // setShowStockedOnly : fonction pour modifier cet état
  // false : valeur initiale (par défaut, on affiche tous les produits)
  const [showStockedOnly, setShowStockedOnly] = useState(false);

  // search : état pour stocker le texte de recherche saisi par l'utilisateur
  // setSearch : fonction pour modifier le texte de recherche
  // "" : valeur initiale (chaîne vide, aucun filtre au départ)
  const [search, setSearch] = useState("");

  // return : retourne le JSX (JavaScript XML) qui sera affiché à l'écran
  return (
    // className="container my-3" : classes Bootstrap
    // container : conteneur avec largeur maximale et centrage automatique
    // my-3 : marge verticale (margin-y) de 3 unités Bootstrap
    <div className="container my-3">
      {/* 
        SearchBar : composant pour la barre de recherche et le filtre
        On passe les états et les fonctions de modification en props
        - search : valeur actuelle du champ de recherche
        - onSearchChange : fonction appelée quand l'utilisateur tape dans le champ
        - showStockedOnly : état actuel de la checkbox
        - onStockedOnlyChange : fonction appelée quand l'utilisateur coche/décoche
      */}
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        showStockedOnly={showStockedOnly}
        onStockedOnlyChange={setShowStockedOnly}
      />
      {/* 
        ProductTable : composant qui affiche le tableau des produits
        products={PRODUCTS} : on passe le tableau de produits en prop
      */}
      <ProductTable products={PRODUCTS} />
    </div>
  );
}

// Composant SearchBar : barre de recherche et filtre pour les produits
// Props reçues :
// - showStockedOnly : booléen indiquant si on filtre par stock
// - onStockedOnlyChange : fonction pour modifier le filtre de stock
// - search : texte de recherche actuel
// - onSearchChange : fonction pour modifier le texte de recherche
function SearchBar({
  showStockedOnly,
  onStockedOnlyChange,
  search,
  onSearchChange,
}) {
  return (
    <div>
      {/* 
        className="mb-3" : classe Bootstrap pour marge en bas (margin-bottom) de 3 unités
        Cela crée un espacement entre le champ de recherche et le tableau
      */}
      <div className="mb-3">
        {/* 
          Input : composant réutilisable pour le champ de recherche
          - value={search} : valeur contrôlée (le champ affiche toujours la valeur de l'état search)
          - onChange={onSearchChange} : quand l'utilisateur tape, on met à jour l'état search
          - placeholder : texte d'aide affiché dans le champ quand il est vide
        */}
        <Input
          value={search}
          onChange={onSearchChange}
          placeholder="Rechercher..."
        />
        {/* 
          Checkbox : composant réutilisable pour la case à cocher
          - id="stocked" : identifiant unique pour lier le label à l'input
          - checked={showStockedOnly} : état contrôlé (la checkbox reflète l'état showStockedOnly)
          - onChange={onStockedOnlyChange} : quand on coche/décoche, on met à jour l'état
          - label : texte affiché à côté de la checkbox
        */}
        <Checkbox
          id="stocked"
          checked={showStockedOnly}
          onChange={onStockedOnlyChange}
          label="N'afficher que les produits en stock"
        />
      </div>
    </div>
  );
}

// Composant ProductTable : affiche le tableau des produits
// Props :
// - products : tableau d'objets produits à afficher
function ProductTable({ products }) {
  // rows : tableau qui contiendra tous les éléments JSX à afficher dans le tableau
  // On va le remplir progressivement avec les lignes de catégories et de produits
  const rows = [];

  // lastCategory : variable pour suivre la dernière catégorie affichée
  // Permet de détecter quand on change de catégorie pour insérer un en-tête
  let lastCategory = null;

  // Boucle for...of : parcourt chaque produit du tableau products
  // for (let product of products) : pour chaque produit dans products
  for (let product of products) {
    // Si la catégorie du produit actuel est différente de la dernière catégorie affichée
    // Cela signifie qu'on arrive à une nouvelle catégorie
    if (product.category !== lastCategory) {
      // On ajoute une ligne d'en-tête de catégorie dans le tableau rows
      // key={product.category} : prop spéciale React pour identifier de manière unique chaque élément
      // React utilise la key pour optimiser le rendu et savoir quels éléments ont changé
      rows.push(
        <ProductCategoryRow key={product.category} name={product.category} />
      );
      // On met à jour lastCategory pour se souvenir de la catégorie actuelle
      lastCategory = product.category;
    }
    // On ajoute toujours une ligne de produit après avoir vérifié la catégorie
    // key={product.name} : on utilise le nom du produit comme clé unique
    rows.push(<ProductRow product={product} key={product.name} />);
  }

  // Retourne le JSX du tableau HTML
  return (
    // className="table" : classe Bootstrap pour styliser le tableau
    // thead : en-tête du tableau (ligne de titres)
    // tbody : corps du tableau (lignes de données)
    // {rows} : on affiche tous les éléments JSX stockés dans le tableau rows
    <table className="table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prix</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

// Export par défaut : permet d'importer ce composant avec "import App from './App.jsx'"
export default App;
