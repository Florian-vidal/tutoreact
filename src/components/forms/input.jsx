// Composant Input : un composant réutilisable pour créer des champs de saisie
// Les paramètres entre accolades {} sont appelés "props" (propriétés)
// Elles permettent de passer des données du composant parent au composant enfant
export function Input({ placeholder, value, onChange }) {
  return (
    <div>
      {/* 
        input : élément HTML natif pour la saisie de texte
        - type="text" : définit le type de champ (texte)
        - className="form-control" : classe Bootstrap pour styliser le champ
        - value={value} : valeur contrôlée (controlled component)
          Le champ affiche toujours la valeur passée en prop
        - placeholder={placeholder} : texte d'aide affiché quand le champ est vide
        - onChange : fonction appelée à chaque modification du texte
          e.target.value : récupère la nouvelle valeur saisie
      */}
      <input
        type="text"
        className="form-control"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
