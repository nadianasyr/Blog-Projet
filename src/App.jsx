import { BrowserRouter,Routes,Route } from "react-router";
import Layout from './layout'
import Home from './home'
import Articles from './articles'
import Details from './details'
import Introuvable from "./introuvable";
import { donneeArticles } from "./data";
import {useState} from 'react'
import './App.css';
function App(){
  const [articles,setarticles]=useState(donneeArticles)
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="/articles" element={<Articles articles={articles}/>} />
        <Route path="/articles/:id" element={<Details articles={articles}/>} />
      </Route>
      <Route path="*" element={<Introuvable />} />
    </Routes>
    </BrowserRouter>
  )
}
export default App