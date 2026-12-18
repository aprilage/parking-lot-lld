import type { Ticket } from "./Ticket";
import { TicketState } from "./TicketState";
import { ClosedState } from "./ClosedState";

export class PaidState implements TicketState {
    pay(ticket: Ticket): boolean {
        throw new Error(`Ticket ${ticket.id} has already been paid`);
    }
    exit(ticket: Ticket): boolean {
        ticket.setState(new ClosedState());
        return true;
    }
}