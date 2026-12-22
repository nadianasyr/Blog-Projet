import { Link } from 'react-router';
export default function Introuvable() {
  return (
    <div className="introuvable">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>La page que vous cherchez n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}
