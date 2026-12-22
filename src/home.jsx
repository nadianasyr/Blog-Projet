import { Link} from 'react-router'
export default function Home(){
    return(
        <div className='home'>
            <h1>Bienvenue dans notre Blog!</h1>
            <p>Découvrez des articles sur le développement web :
                JavaScript, PHP, React , Laravel , html et css.
            </p>
            <Link to="/articles">Découvrir les articles</Link>
        </div>
       
    )
}