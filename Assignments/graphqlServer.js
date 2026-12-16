// Import required modules
const express = require('express');
const { graphqlHTTP } = require('express-graphql');

const {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLInt
} = require('graphql');

// Create Student Type
const StudentType = new GraphQLObjectType({
    name: 'Student',
    fields: {
        name: { type: GraphQLString },
        course: { type: GraphQLString },
        semester: { type: GraphQLInt }
    }
});

// Create Query
const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        student: {
            type: StudentType,
            resolve() {
                return {
                    name: 'Aparna',
                    course: 'B.Tech CSE',
                    semester: 3
                };
            }
        }
    }
});

// Create GraphQL Schema
const schema = new GraphQLSchema({
    query: RootQuery
});

// Create Express App
const app = express();

// GraphQL Route
app.use('/graphql', graphqlHTTP({
    schema: schema,
    graphiql: true
}));

// Start Server
app.listen(4000, () => {
    console.log('GraphQL Server running at http://localhost:4000/graphql');
});