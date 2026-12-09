import { useState, useEffect } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import BooksAppService from './services/books-app'

function App() {
  const [user, setUser] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState({})
  const [searchType, setSearchType] = useState('title')

  useEffect(() => {
    BooksAppService
      .getUserInfo()
      .then(user => setUser ([user.id, user.username]))
  }, [])
  
  const handleSearchForBook = () => {
    BooksAppService
      .searchForBook(searchType, searchTerm)
      .then(response => setSearchResults(response))
  }

  // console.log('search term', searchTerm)
  // console.log('search results', searchResults)
  console.log('search type:', searchType)

  return (
    <>
    <h1>Books Wrapped</h1>
    <h3>Documenting and Celebrating Your Reads!</h3>
    <div>User: {user}</div>
    <SearchBar
      handleSearchTermUpdate={setSearchTerm}
      handleSearchTypeUpdate={setSearchType}
      handleSearchForBook={handleSearchForBook}></SearchBar>
    
    {Object.keys(searchResults).length > 0 && (
      <div>
      <div>Search Results:</div>
      <ul>
        {searchResults.hits.slice(0, 5)
          .map((book, index) => (
            <li key={index}>{book.document.title}</li>
          ))}
      </ul>
      </div>
    )}
    

    </>
  )
}

export default App
