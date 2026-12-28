const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

// Schema: data ka structure aur operations
const schema = buildSchema(`
  type Student {
    id: Int
    name: String
    age: Int
  }

  type Query {
    hello: String
    students: [Student]
    student(id: Int!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!): Student
  }
`);

// Dummy data
let students = [
  { id: 1, name: 'Asha', age: 21 },
  { id: 2, name: 'Ravi', age: 19 }
];

// Resolvers: har operation ka kaam
const root = {
  hello: () => 'Hello from GraphQL!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
  addStudent: ({ name, age }) => {
    const newStudent = { id: students.length + 1, name, age };
    students.push(newStudent);
    return newStudent;
  }
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true // browser mein testing ke liye interface
  })
);

app.listen(4000, () => {
  console.log('GraphQL server: http://localhost:4000/graphql');
});