import type { Ticket } from "./Ticket";
import { TicketState } from "./TicketState";
import { PaidState } from "./PaidState";

export class ActiveState implements TicketState {
    // holds the rules for what paying does in this state: is it allowed, and what comes next
    pay(ticket: Ticket): boolean {
        ticket.setState(new PaidState());
        return true;
    }

    exit(ticket: Ticket): boolean {
        // if active and vehicle tries to exit, let them know to pay first, no update to state
        throw new Error(`Pay Ticket ${ticket.ticketId} to exit.`);
    }

}