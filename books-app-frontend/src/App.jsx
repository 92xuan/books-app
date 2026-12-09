import { useState, useEffect } from 'react'
import './App.css'
import BooksAppService from './services/books-app'

function App() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    BooksAppService
      .getUserInfo()
      .then(user => setUser ([user.id, user.username]))
  }, [])

  const handleSearchTermUpdate = (event) => {setSearchTerm(event.target.value)}
  
  const handleSearchForBook = (event) => {
    event.preventDefault()
    BooksAppService
      .searchForBook(searchTerm)
  }

  console.log('search term', searchTerm)

  return (
    <>
    <h1>Books Wrapped</h1>
    <h3>Documenting and Celebrating Your Reads!</h3>
    <div>User: {user}</div>
    <h3>Search</h3>
    <div>Search (Title, author name, series): 
      <input onChange={handleSearchTermUpdate}></input> 
      <button onClick={handleSearchForBook}>Search</button></div>

    

    </>
  )
}

export default App
