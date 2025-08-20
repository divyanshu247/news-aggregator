import {useState} from 'react';
import {useEffect} from 'react';
import './App.css';
import Navbar from './Navbar';
const API_KEY='200fcdecf8624b80aa5407fd32196bd6';

function App(){
  const [articles,setArticles]=useState([]);
  const [loading,setLoading]=useState(true);
  const [searchTerm,setSearchTerm]=useState('');
  const [query,setQuery]=useState('top-headlines?country=us');
  const [activeCategory,setActiveCategory]=useState('General');


  useEffect(()=>{
    const fetchNews= async ()=>{
      setLoading(true);
      try{
        const url = `https://newsapi.org/v2/${query}&apiKey=${API_KEY}`;
        const response= await fetch(url);
        if(!response.ok){
          throw new Error('failed to fetch news');
        }
        const data= await response.json();
        setArticles(data.articles);

      }
      catch (error){
        console.error("Error fetching news:", error);
      } finally{
        setLoading(false);
      }
    };
    fetchNews();
  },[query]);
  const handleSearchTerm=(event)=>{
    event.preventDefault();
   const newQuery = searchTerm.trim();
    if (newQuery) {
      setQuery(`everything?q=${newQuery}`);
      setActiveCategory(null);
    } else {
      
      {
        setQuery('top-headlines?country=us');
        setActiveCategory('General');
      }
    }
    
  };
  const handleCategoryChange=(category)=>{
    if(activeCategory!==category){
      setQuery(`top-headlines?country=us&category=${category.toLowerCase()}`);
      setActiveCategory(category);
    }
  }
  if(loading){
    return <div>Loading news....</div>;
  }

   return(
    <div className="App">
      < Navbar 
        onSearch={handleSearchTerm} 
        onCategoryChange={handleCategoryChange} 
        activeCategory={activeCategory} 
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />
      
      <h1>Top Headlines</h1>
      
      <form className="search-form" onSubmit={handleSearchTerm}>
        <input 
          type="text" 
          placeholder="Search for news..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        <button type="submit">Search</button>
      </form>


      <div className="articles-container">
        {articles.length > 0 ? (
          articles.map((article, index) => (
            <div key={index} className="article-card">
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              {article.urlToImage && <img src={article.urlToImage} alt={article.title} />}
              <button href={article.url} target="_blank" rel="noopener noreferrer">Read More</button>
            </div>
          ))
        ) : (
          <p>No articles found.</p>
        )}
      </div>
    </div>
  );
}

export default App;

    