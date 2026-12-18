import { Spot } from "./Spot";
import { Vehicle } from "./Vehicle";
import { TicketState } from "./TicketState"
import { ActiveState } from "./ActiveState";

export class Ticket {
    private currentState: TicketState = new ActiveState();
    private exitTime: Date | null = null; //null until they leave
    public readonly ticketId: string;
    constructor(
        public readonly vehicle: Vehicle,
        public readonly spot: Spot,
        public readonly entryTime: Date = new Date()
    ) {
        this.ticketId = `${this.entryTime.getTime()}-${spot.spotId}-${vehicle.licensePlate}`;
    }


    setState(state: TicketState): void {
        // updates this.currentState to whatever the ticket state is
        this.currentState = state;
    }

    pay(): boolean {
        // here's where we'd calculate fee based on time in parking spot
        return this.currentState.pay(this);
    }

    exit(): boolean {
        const exitSuccessful: boolean = this.currentState.exit(this);
        if (exitSuccessful) {
            this.exitTime = new Date();
            return true;
        } else {
            return false;
        }
    }

}