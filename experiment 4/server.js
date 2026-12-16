// Import modules
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

// Create Express app
const app = express();

// Define Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student(rollNo: Int!): String
    }
`);
// Define Resolver
const root = {
    hello: () => {
        return "Hello Aparna!";
    },

    student: (args) => {
        if (args.rollNo === 101) {
            return "Aparna Tiwari - CSE";
        }

        return "Student not found";
    }
};

// Setup GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
});