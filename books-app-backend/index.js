require('dotenv').config();
const express = require('express');
const morgan = require('morgan')
const cors = require('cors')
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/express');

const HEADERS = {
                'Content-Type': 'application/json', 
                'Authorization': `Bearer ${process.env.HARDCOVER_API_KEY}`, 
            }

const app = express()

app.use(morgan('tiny'))
app.use(cors({ origin: 'http://localhost:5173' }))

const schema = buildSchema(`
  type User {
    id: ID!
    username: String!
  }

  type Query {
    me: User
  }
`);

const root = {
  me: () => {
    return {
      id: '101',
      username: 'coder_jane'
    };
  }
};

app.all('/graphql', createHandler({
  schema: schema,
  rootValue: root
}));

app.get('/', (req, res) => {
  res.send('<h1>Welcome to the Books API Backend!</h1>')
})

app.get('/api/hardcover-user-info', async (req, res, next) => {
    const query = `
        query {
            me {
                id
                username
            }
        }`
    
    try {
        const response = await fetch('https://api.hardcover.app/v1/graphql', {
            method: 'POST', 
            headers: HEADERS,
            body: JSON.stringify({ query }),
        });

        if (!response.ok) {
            const error = new Error(`Hardcover API Error: ${response.status}`)
            error.status = res.status
            throw error
        }

        const result = await response.json()

        const user = result.data.me[0]
        res.json(user)

    } catch (error) {
        next(error)
    }
})

app.get('/api/search/:searchType/:searchTerms', async (req, res, next) => {
    const { searchType, searchTerms } = req.params;

    const query = `
        query bookSearch($searchType: String!, $searchTerms: String!) {
            search(
                query: $searchTerms,
                query_type: "Book", 
                fields: $searchType, 
                weights: "5", 
                typos: "2",
                per_page: 1000, 
                page: 1,
            ) {
                results
            }
        }`
    
    const variables = { searchType, searchTerms }

    try {
        const response = await fetch('https://api.hardcover.app/v1/graphql', {
            method: 'POST', 
            headers: HEADERS,
            body: JSON.stringify({ query, variables }),
        });

        if (!response.ok) {
            const error = new Error(`Hardcover API Error: ${response.status}`)
            error.status = response.status
            throw error
        }

        const result = await response.json()

        if (result.errors) {// Catch GraphQL-level errors returned with a 200 status
            const error = new Error(result.errors[0].message);
            error.status = 400;
            throw error;
        }

        const searchResults = result.data.search.results
        res.json(searchResults)
    } catch (error) {next(error)}
})

const errorHandler = (error, req, res, next) => {
    console.error(error.message)
    const status = error.status || 500
    res.status(status).json({ error: error.message || 'internal server error'})
}

app.use(errorHandler)


const PORT = process.env.PORT
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`)
})