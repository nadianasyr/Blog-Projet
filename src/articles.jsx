import { Link } from 'react-router';
export default function Articles({ articles }) {
    return (
    <div className="article">
        <h1>Nos articles</h1>
        <div className="articles-container">
            {articles.map((article) => (
            <div className="article-card" key={article.id}>
                <img src={article.image} alt={article.title} />
                <h2 className="article-title">{article.title}</h2>
                <p className="article-author"><strong>Auteur :</strong> <span>{article.author}</span></p>
                <p className="article-description">{article.description}</p>
                <Link to={"/articles/" + article.id}>
                Voir Details
                </Link>
            </div>
            ))}
        </div>
    </div>
    );
}
