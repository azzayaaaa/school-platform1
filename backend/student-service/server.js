require('dotenv').config();
const { ApolloServer, gql } = require('apollo-server');
const resolvers = require('./src/graphql/resolvers');
const { initRabbit } = require('./src/lib/clients');


const typeDefs = gql`
  type Student {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    students: [Student]
  }

  type Mutation {
    createStudent(name: String!, email: String!): Student
  }
`;

async function start() {

  const server = new ApolloServer({ 
    typeDefs, 
    resolvers,

    context: ({ req }) => {
      const userId = req.headers['x-user-id'];
      const userRole = req.headers['x-user-role'];
      return { userId, userRole };
    }
  });


  await initRabbit();


  const { url } = await server.listen({ port: 3002 });
  console.log(`👨‍🎓 Student GraphQL Service ready at ${url}`);
}

start().catch(err => {
    console.error("Сервер асахад алдаа гарлаа:", err);
});