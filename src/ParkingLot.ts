import type { Floor } from "./Floor";
import { Ticket } from "./Ticket";
import { Vehicle, VehicleSize } from "./Vehicle";

export class ParkingLot {
    private readonly tickets = new Map<string, Ticket>();
    constructor(
        private readonly floors: Floor[],
    ) { }

    enter(vehicle: Vehicle): Ticket {
        for (const floor of this.floors) {
            const spot = floor.findAvailableSpot(vehicle);
            if (spot) {
                spot.park(vehicle);
                const ticket = new Ticket(vehicle, spot);
                this.tickets.set(ticket.ticketId, ticket);
                return ticket;
            }
        }
        throw new Error(`There are no available spots in the lot for a ${VehicleSize[vehicle.size]} vehicle.`);

    }

    exit(ticket: Ticket): void {
        if (!this.tickets.has(ticket.ticketId)) {
            throw new Error(`No ticket was found with ID#${ticket.ticketId}`);
        }
        if (ticket.exit()) {
            ticket.spot.unpark();
        }
    }
}

/**
 * 1. What does ParkingLot own?
 * - floors: Floor
 * - storage for tickets from vehicles parked on the floor. This should
 * be created inside the class
 * 2. Which of those go in the constructor, and which start empty?
 * 3. What does enter(vehicle) need to do, in order:
 *      if current floor has spots for vehicle size:
 *          vehicle parks, ticket generated, return ticket
 *      else if current floor doesn't have spots: 
 *          switch to the next floor and repeat check.
 *      if there are no floors with available spots, throw an error 
 *          instead of null so we know specifically why the vehicle can't park:
 *          lot full, or just no available spots of the right size
 *      enter(vehicle) should return a ticket. 
 *      park() should return true before a ticket is created.
 *      new Ticket should be saved to the ParkingLot's ticket storage Map
 * 4. exit(ticket)
 *      look up ticket to make sure it's one that belongs to this lot
 *      vehicle pays ticket which allows it to exit the spot.
 *      we update the ticket status in our floor's ticket storage
 *      once state is updated, each class should take care of resetting,
 *      and we can call the method from here using the spot id from ticket:
 *          ticket.spot.unpark() which should set
 *         spot.isAvailable() to return true;
 * 
 */