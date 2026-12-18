import { Floor } from "./Floor";
import { Vehicle, VehicleSize } from "./Vehicle";
import { Spot, SpotSize } from "./Spot";
import { describe, it, expect } from "vitest";

describe("Floor", () => {
    it("is full after every spot is taken", () => {
        const floor = new Floor("A", [new Spot(SpotSize.Compact, "A-1")]);
        floor.findAvailableSpot(new Vehicle("ABC123", VehicleSize.Compact))
            ?.park(new Vehicle("ABC123", VehicleSize.Compact));
        expect(floor.isFull()).toBe(true);
    });
});