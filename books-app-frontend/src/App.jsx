import { useState, useEffect } from 'react'
import './App.css'
import SearchForm from './components/SearchForm'
import SearchResultsDisplay from './components/SearchResultsDisplay'
import BooksAppService from './services/books-app'
import Notifications from './components/Notifications'

function App() {
  const [user, setUser] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [searchType, setSearchType] = useState('title')
  const [searchResults, setSearchResults] = useState({})
  const [searchPage, setSearchPage] = useState(1)
  const [notifications, setNotifications] = useState('')

  const notificationDuration = 5000
  const resultsPerPage = 5

  useEffect(() => {
    BooksAppService
      .getUserInfo()
      .then(user => setUser ([user.id, user.username]))
  }, [])

  const nextPage = () => setSearchPage(searchPage + 1)
  const prevPage = () => setSearchPage(searchPage - 1)

  const displayNotification = (message) => {
    setNotifications(message)
    setTimeout(() => setNotifications(null), notificationDuration)
  }
  
  const handleSearchForBook = () => {
    BooksAppService
      .searchForBook(searchType, searchTerm)
      .then(response => {
        setSearchResults(response)
        setSearchPage(1)
      })
  }

  const resetSearch = () => {
    setSearchTerm('')
    setSearchResults({})
    setSearchPage(1)
  }

  return (
    <>
      <h1>Books Wrapped</h1>
      <h3>Documenting and Celebrating Your Reads!</h3>
      <div>User: {user}</div>
      <Notifications message={notifications}/>

      <div className='body-container'>

        <div className='sub-body-container'>

          <h3>My Books</h3>

        </div>

        <div className='sub-body-container'>

          <h3>Search</h3>

          <SearchForm
          searchTerm={searchTerm}
          searchType={searchType}
          searchResults={searchResults}
          handleSearchTermUpdate={setSearchTerm}
          handleSearchTypeUpdate={setSearchType}
          handleSearchForBook={handleSearchForBook}
          displayNotification={displayNotification}
          resetSearch={resetSearch}></SearchForm>

          <SearchResultsDisplay
          searchResults={searchResults}
          searchPage={searchPage}
          resultsPerPage={resultsPerPage}
          prevPage={prevPage}
          nextPage={nextPage}></SearchResultsDisplay>
        
        </div>

      </div>
      

    </>
  )
}

export default App
