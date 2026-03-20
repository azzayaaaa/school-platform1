const { buildSchema } = require('graphql');

module.exports = buildSchema(`
  type Student {
    id: Int
    name: String
    email: String
  }
  type Query {
    student(id: Int!): Student
    allStudents: [Student]
  }
  type Mutation {
    createStudent(name: String!, email: String!): Student
  }
`);