import {NavLink,Outlet}from 'react-router'
export default function Layout(){
    return(
        <div>
            <header className='header'>
                <h1 className='logo'>Blog</h1>
                <nav className='navbar'>
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/articles" end>Articles</NavLink>
                </nav>
            </header>
            <main>
                <Outlet/>
            </main>
            <footer className='footer'>
                <p>Blog articles-nasyr</p>
            </footer>
        </div>
    )
}