// Composant Checkbox : un composant réutilisable pour créer des cases à cocher
// Props reçues :
// - checked : booléen indiquant si la checkbox est cochée ou non
// - onChange : fonction appelée quand l'utilisateur coche/décoche
// - label : texte affiché à côté de la checkbox
// - id : identifiant unique pour lier le label à l'input (accessibilité)
export function Checkbox({ checked, onChange, label, id }) {
  return (
    // form-check : classe Bootstrap pour structurer une checkbox avec son label
    // Elle gère l'alignement et l'espacement entre l'input et le label
    <div className="form-check">
      {/* 
        input type="checkbox" : case à cocher HTML
        - id={id} : identifiant unique (nécessaire pour lier avec le label)
        - className="form-check-input" : classe Bootstrap pour styliser la checkbox
        - checked={checked} : état contrôlé (la checkbox reflète toujours la prop checked)
        - onChange : appelé quand l'utilisateur clique sur la checkbox
          e.target.checked : récupère le nouvel état (true si cochée, false sinon)
      */}
      <input
        id={id}
        type="checkbox"
        className="form-check-input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {/* 
        label : texte cliquable associé à la checkbox
        - htmlFor={id} : lie le label à l'input avec le même id (accessibilité)
          Quand on clique sur le label, la checkbox se coche/décoche automatiquement
        - className="form-check-label" : classe Bootstrap pour styliser le label
      */}
      <label htmlFor={id} className="form-check-label">
        {label}
      </label>
    </div>
  );
}
