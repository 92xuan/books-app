import axios from 'axios'
const baseurl = 'http://localhost:3001/api'

const getUserInfo = async () => {
    const request = axios.get(`${baseurl}/hardcover-user-info`)
    return request.then(response => {
        console.log('user info', response.data)
        return response.data
    })
}

const searchForBook = async (searchType, searchTerms) => {
    const request = axios.get(`${baseurl}/search/${searchType}/${searchTerms}`)
    return request.then(response => {
        console.log('search results', response.data)
        return response.data
    })
}

export default { getUserInfo, searchForBook }