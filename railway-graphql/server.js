const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema, GraphQLError } = require("graphql");

// ---------- Schema ----------
const schema = buildSchema(`
  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: String!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: String!
  }

  input BookingInput {
    trainId: ID!
    passengerId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: String!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: String!): Booking!
  }
`);

// ---------- In-memory data ----------
const trains = [
  { id: "1", trainNumber: "12301", name: "Rajdhani Express", source: "Delhi", destination: "Kolkata", availableSeats: 2 },
  { id: "2", trainNumber: "12002", name: "Shatabdi Express", source: "Delhi", destination: "Lucknow", availableSeats: 5 },
  { id: "3", trainNumber: "12951", name: "Mumbai Rajdhani", source: "Mumbai", destination: "Delhi", availableSeats: 0 },
];

const passengers = [
  { id: "1", name: "Rahul", age: 25, bookings: [] },
  { id: "2", name: "Priya", age: 30, bookings: [] },
];

const bookings = [];

// ---------- Helpers ----------
const generatePNR = () => String(Math.floor(1000000000 + Math.random() * 9000000000));

const findTrain = (id) => {
  const train = trains.find((t) => t.id === id);
  if (!train) {
    throw new GraphQLError(`Train with ID ${id} not found`, {
      extensions: { code: "TRAIN_NOT_FOUND" },
    });
  }
  return train;
};

const findPassenger = (id) => {
  const passenger = passengers.find((p) => p.id === id);
  if (!passenger) {
    throw new GraphQLError(`Passenger with ID ${id} not found`, {
      extensions: { code: "PASSENGER_NOT_FOUND" },
    });
  }
  return passenger;
};

// ---------- Resolvers (root) ----------
// Nested fields (Booking.train, Booking.passenger, Passenger.bookings)
// are resolved automatically because the objects already contain them.
const root = {
  searchTrains: ({ source, destination }) =>
    trains.filter(
      (t) =>
        t.source.toLowerCase() === source.toLowerCase() &&
        t.destination.toLowerCase() === destination.toLowerCase()
    ),

  bookingByPNR: ({ pnr }) => bookings.find((b) => b.pnr === pnr) || null,

  bookTicket: ({ input }) => {
    const train = findTrain(input.trainId);
    const passenger = findPassenger(input.passengerId);

    if (train.availableSeats <= 0) {
      throw new GraphQLError(`No seats available on ${train.name}`, {
        extensions: { code: "NO_SEATS_AVAILABLE" },
      });
    }

    train.availableSeats -= 1;

    const booking = {
      pnr: generatePNR(),
      train,
      passenger,
      seatClass: input.seatClass,
      status: "CONFIRMED",
    };

    bookings.push(booking);
    passenger.bookings.push(booking);
    return booking;
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) {
      throw new GraphQLError(`Booking with PNR ${pnr} not found`, {
        extensions: { code: "BOOKING_NOT_FOUND" },
      });
    }

    if (booking.status === "CANCELLED") {
      throw new GraphQLError(`Booking with PNR ${pnr} is already cancelled`, {
        extensions: { code: "ALREADY_CANCELLED" },
      });
    }

    booking.train.availableSeats += 1;
    booking.status = "CANCELLED";
    return booking;
  },
};

// ---------- Express + GraphiQL ----------
const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/graphql`);
});