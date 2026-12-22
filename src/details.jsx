import { useParams, Link } from 'react-router';
import { useState } from 'react';
export default function Details({ articles }) {
    const { id } = useParams();
    const res = articles.find((article) => (
        article.id === Number(id)
    ));
    const [commentaires, setCommentaires] = useState(res ? res.commentaires : []);
    const [nom, setNom] = useState('');
    const [texte, setTexte] = useState('');
    if (!res) {
        return <p>Article introuvable</p>;
    }
    const ajouterCommentaire = () => {
        if (nom.trim() === '' || texte.trim() === '') {
            return;
        }
        const nouveauCommentaire = {
            id: Date.now(),
            nom: nom,
            texte: texte,
            proprietaire: true
        };
        setCommentaires([...commentaires, nouveauCommentaire]);
        setNom('');
        setTexte('');
    };
    const supprimerCommentaire = (id) => {
        setCommentaires(commentaires.filter((commentaire) => commentaire.id !== id));
    };
    return (
    <div className="details">
        <div className="details-card">
            <img className="details-image" src={res.image} alt={res.title}/>
            <h1 className="details-title">{res.title}</h1>
            <div className="details-info">
                <p><strong>Auteur :</strong> {res.author}</p>
                <p><strong>Date :</strong> {res.date}</p>
            </div>
            <p className="details-description">{res.description}</p>
            <div className="details-content">
                <h2>Contenu complet</h2>
                <p>{res.contenu}</p>
            </div>
            <Link to="/articles" className="details-back">Retour aux articles</Link>
            </div>
            <div className="comments-section">
                <h2>Commentaires ({commentaires.length})</h2>
                {commentaires.map((commentaire) => (
                    <div className="comment-card" key={commentaire.id}>
                    <h4>{commentaire.nom}</h4>
                    <p>{commentaire.texte}</p>
                    {commentaire.proprietaire && (
                        <button className="delete-button" onClick={() => supprimerCommentaire(commentaire.id)}>Supprimer</button>
                    )}
                    </div>
                ))}
            </div>
            <div className="add-comment">
                <h2>Ajouter un commentaire</h2>
                <input type="text" placeholder="Votre nom" value={nom} onChange={(e) => setNom(e.target.value)}/>
                <textarea placeholder="Votre commentaire" value={texte} onChange={(e) => setTexte(e.target.value)}/>
                <button onClick={ajouterCommentaire}>Ajouter </button>
            </div>
    </div>
    );
}
