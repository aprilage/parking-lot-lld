import { describe, it, expect, beforeEach } from "vitest";
import { ParkingLot } from "./ParkingLot";
import { Floor } from "./Floor";
import { Spot, SpotSize } from "./Spot";
import { Vehicle, VehicleSize } from "./Vehicle";
// import ParkingLot, Vehicle, etc.

describe("ParkingLot", () => {
    let lot: ParkingLot;

    beforeEach(() => {
        lot = new ParkingLot([
            new Floor("F1", [
                new Spot(SpotSize.Compact, "A1"),
                new Spot(SpotSize.Large, "A2"),
                new Spot(SpotSize.Regular, "A3"),
                new Spot(SpotSize.Regular, "A4"),
                new Spot(SpotSize.Regular, "A5")
            ]),

        ]);
    });

    it("frees the spot after a paid ticket exits", () => {
        // 1. enter a car, keep the ticket
        const vehicle: Vehicle = new Vehicle("AJV123", VehicleSize.Regular);
        const ticket = lot.enter(vehicle);
        const sameSpot = ticket.spot;
        // 2. pay the ticket
        ticket.pay();
        // 3. exit the ticket
        lot.exit(ticket);
        // 4. enter another car and expect it to get the same spot
        const vehicle2: Vehicle = new Vehicle("BIK234", VehicleSize.Regular);
        let ticket2 = lot.enter(vehicle2);
        expect((ticket2.spot)).toBe(sameSpot);
    });

    it("throws when you exit before paying", () => {
        // 1. enter a car, keep the ticket
        const ticket = lot.enter(new Vehicle("AJV123", VehicleSize.Regular))
        // 2. exit the ticket and expect to throw
        expect(() => lot.exit(ticket)).toThrow("to exit");
    });

    it("throws when there are no available spots and vehicle tries to park", () => {
        lot.enter(new Vehicle("ANM445", VehicleSize.Compact))
        lot.enter(new Vehicle("asd334", VehicleSize.Large))
        lot.enter(new Vehicle("AJV123", VehicleSize.Regular))
        lot.enter(new Vehicle("VVV111", VehicleSize.Regular))
        lot.enter(new Vehicle("LLL444", VehicleSize.Regular))
        expect(() => lot.enter(new Vehicle("BBB654", VehicleSize.Regular))).toThrow("no available spots in the lot");
    })
});