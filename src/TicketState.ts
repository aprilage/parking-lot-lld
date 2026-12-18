import { Ticket } from "./Ticket";

export interface TicketState {
    pay(ticket: Ticket): boolean;
    exit(ticket: Ticket): boolean;

}