// Import de StrictMode : un composant React qui aide à détecter les problèmes dans l'application
// Il active des vérifications supplémentaires en mode développement
import { StrictMode } from "react";

// Import des fonctions nécessaires pour rendre (afficher) notre application React dans le DOM
// createRoot : nouvelle API React 18+ pour créer une racine de rendu
import { createRoot } from "react-dom/client";

// Import du CSS de Bootstrap pour avoir accès à toutes les classes de style Bootstrap
// (comme btn, form-control, container, etc.)
import "bootstrap/dist/css/bootstrap.min.css";

// Import de notre composant principal App
import App from "./App.jsx";

// Sélection de l'élément HTML avec l'id "root" (défini dans index.html)
// Création d'une racine React et rendu du composant App à l'intérieur
// C'est ici que notre application React démarre et s'affiche dans le navigateur
createRoot(document.getElementById("root")).render(<App />);
