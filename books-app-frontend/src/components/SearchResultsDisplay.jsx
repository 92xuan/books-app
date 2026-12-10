const NavigationBar = ({
    prevPage,
    nextPage,
    resultsStart,
    resultsEnd,
    numOfHits, 
    searchPage
}) => { 
    return (
        <div className='navigation-bar'>
            {searchPage > 1 && (
                <button id='prev-button' onClick={prevPage}>Prev</button>)
            }

            <div className='search-results-summary'>
                Displaying results {resultsStart + 1} to {Math.min(resultsEnd, numOfHits)} of {numOfHits}</div>

            {resultsEnd < numOfHits && (
                <button id='next-button' onClick={nextPage}>Next</button>
            )}
        </div>
    )}

const BookResult = ({book}) => (

    <li key={book.document.slug} className='book-result'>

        {book.document.image.url ? (
        <img src={book.document.image.url} height={60} className='book-image'/>
        ) : (
        <span className='book-image'>No image available</span>
        )}

        <div className='book-result-text'>
            <div className="book-title">{book.document.title}</div>
            <div className="author-name">Author: {book.document.author_names[0]}</div>
        </div>

        <button className='add-button'>Add</button>

    </li>
)

const SearchResultsDisplay = (
    {searchResults,
    searchPage,
    resultsPerPage,
    prevPage, 
    nextPage
}) => {

    const hits = searchResults?.hits ?? {}
    const numOfHits = Object.keys(hits).length

    if (numOfHits === 0) {return null}

    const resultsStart = (searchPage - 1) * resultsPerPage
    const resultsEnd = searchPage * resultsPerPage

    return (
        <div>
            <div>Search Results:</div>

            <ul>
            {searchResults.hits.slice((resultsStart), (resultsEnd))
                .map((book) => (<BookResult book={book}/>        
            ))}
            </ul>

            <NavigationBar
            prevPage={prevPage}
            nextPage={nextPage}
            resultsStart={resultsStart}
            resultsEnd={resultsEnd}
            numOfHits={numOfHits}
            searchPage={searchPage}/>
            
        </div>
    )}

export default SearchResultsDisplay