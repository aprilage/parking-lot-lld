import { Vehicle, VehicleSize } from "./Vehicle";
import { Spot, SpotSize } from "./Spot";
import { Floor } from "./Floor";
import { Ticket } from "./Ticket";

const spots = [
    new Spot(SpotSize.Compact, "A-1"),
    new Spot(SpotSize.Regular, "A-2"),
    new Spot(SpotSize.Large, "A-3"),
];

const floor = new Floor("A", spots);
console.log("isFull 1: ", floor.isFull());
console.log("availableCount: ", floor.availableCount());
// const spot = new Spot(SpotSize.Compact, "A1");
const car = new Vehicle("ABC123", VehicleSize.Compact);
const car2 = new Vehicle("BCD234", VehicleSize.Large);
const car3 = new Vehicle("CDE345", VehicleSize.Regular);
const spot = floor.findAvailableSpot(car);
const spot2 = floor.findAvailableSpot(car2);
const spot3 = floor.findAvailableSpot(car3);
if (spot && spot.park(car)) {
    const ticket = new Ticket(car, spot);
    console.log("ticket.pay(): ", ticket.pay());
    console.log("ticket.exit(): ", ticket.exit());
}
// console.log("car: ", spot?.id);
// console.log("car: ", car);
// console.log("spot, car: ", spot?.park(car));
// console.log("spot, car2: ", spot2?.park(car2));
// console.log("spot, car3: ", spot3?.park(car3));
// console.log("isFull 2: ", floor.isFull());

if (spot2 && spot2.park(car2)) {
    const t2 = new Ticket(car2, spot2);
    try { t2.exit(); } catch (e) { console.log((e as Error).message); }
}

// 2. pay twice
// if (spot3 && spot3.park(car3)) {
//     const t3 = new Ticket("Ticket3", car3, spot3);
//     t3.pay();
//     try { t3.pay(); } catch (e) { console.log((e as Error).message); }
// }

// 3. use a closed ticket
if (spot3 && spot3.park(car3)) {
    const t3 = new Ticket(car3, spot3);
    t3.exit();
    try { t3.pay(); } catch (e) { console.log((e as Error).message); }
    try { t3.exit(); } catch (e) { console.log((e as Error).message); }
}


