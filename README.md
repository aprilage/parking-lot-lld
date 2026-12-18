# Parking Lot (LLD Practice)

A practice low-level design project: a parking lot system in TypeScript.
Built to practice object-oriented design, including the State pattern
for ticket lifecycle (Active, Paid, Closed).

## Features

- Vehicles of different sizes get matched to spots that fit
- Tickets move through Active, Paid, and Closed states
- Exiting frees the spot for the next vehicle
- Errors for exiting before paying, a full lot, and unknown tickets

## Getting started

```
npm install
```

## Run the demo

```
npx tsx src/index.ts
```

## Run the tests

```
npm test
```

## Project structure

- `src/` contains the classes (Vehicle, Spot, Floor, Ticket, ParkingLot) and tests