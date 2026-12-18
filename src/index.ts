import { ParkingLot } from "./ParkingLot";
import { Floor } from "./Floor";
import { Spot, SpotSize } from "./Spot";
import { Vehicle, VehicleSize } from "./Vehicle";

function attempt(label: string, fn: () => unknown): void {
    try {
        const result = fn();
        console.log(`PASS  ${label}`, result ?? "");
    } catch (e) {
        console.log(`THROWS ${label}:`, (e as Error).message);
    }
}

// One floor, two spots: one compact, one large
const lot = new ParkingLot([
    new Floor("F1", [
        new Spot(SpotSize.Compact, "A1"),
        new Spot(SpotSize.Large, "A2"),
    ]),
]);

const car = new Vehicle("CAR-1", VehicleSize.Compact);
const car2 = new Vehicle("CAR-2", VehicleSize.Compact);
const truck = new Vehicle("TRK-1", VehicleSize.Large);

// 1. Enter
const ticket = lot.enter(car);
console.log("Ticket issued:", ticket.ticketId);

// 2. Exit before paying should throw
attempt("exit before pay (expect throw)", () => lot.exit(ticket));

// 3. Pay, then exit should work
attempt("pay", () => ticket.pay());
attempt("exit after pay (expect true)", () => lot.exit(ticket));

// 4. Pay or exit again on a closed ticket should throw
attempt("pay closed ticket (expect throw)", () => ticket.pay());
attempt("exit closed ticket (expect throw)", () => lot.exit(ticket));

// 5. Spot freed after exit: the same compact spot can be used again
attempt("re-enter after exit (expect ticket)", () => lot.enter(car2).ticketId);

// 6. Fill the lot, then one more should throw
attempt("enter truck (large spot)", () => lot.enter(truck).ticketId);
attempt("enter when full (expect throw)", () => lot.enter(new Vehicle("CAR-3", VehicleSize.Compact)));