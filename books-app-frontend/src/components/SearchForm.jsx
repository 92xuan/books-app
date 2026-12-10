const SearchForm = ({
    searchType,
    searchTerm,
    searchResults,
    handleSearchTermUpdate, 
    handleSearchForBook, 
    handleSearchTypeUpdate, 
    displayNotification, 
    resetSearch}) => {

        const handleSubmit = (e) => {
            e.preventDefault();
            if (searchTerm.length < 5) {
                displayNotification('Please type a query of 5 letters or more')
            } else {handleSearchForBook()}
        }

        return (
            <form onSubmit={handleSubmit}>
            <div className="search-bar">
                <label>By </label>
                    <select 
                        value={searchType}
                        onChange={(e) => handleSearchTypeUpdate(e.target.value)}
                    >

                        <option value="title">Title</option>
                        <option value="author_names">Author</option>
                        <option value="series_names">Series</option>
                    </select>
                <input 
                    value={searchTerm}
                    onChange={(e) => handleSearchTermUpdate(e.target.value)}>
                </input> 
                <button type="submit">Search</button>
                {Object.keys(searchResults).length > 0 && (
                    <button onClick={resetSearch}>Reset</button>
                )}
            </div>
            </form>
        )
}

export default SearchForm