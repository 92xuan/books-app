const SearchBar = ({
    searchType,
    searchTerm,
    handleSearchTermUpdate, 
    handleSearchForBook, 
    handleSearchTypeUpdate}) => {

        const handleSubmit = (e) => {
            e.preventDefault();
            handleSearchForBook()
        }

        return (
            <form onSubmit={handleSubmit}>
            <div>
                <label>Search by</label>
                    <select 
                        value={searchType}
                        onChange={(e) => handleSearchTypeUpdate(e.target.value)}
                    >

                        <option value="title">Title</option>
                        <option value="author_names">Author</option>
                        <option value="series_names">Series</option>
                    </select>
            </div>
            <div>
                <input 
                    value={searchTerm}
                    onChange={(e) => handleSearchTermUpdate(e.target.value)}>
                </input> 
                <button type="submit">Search</button>
            </div>
            </form>
        )
}

export default SearchBar