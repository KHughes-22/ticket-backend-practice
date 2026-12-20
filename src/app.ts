import express, { Express, Request, Response } from 'express';
import { DatabaseSync } from 'node:sqlite';
import { getTickets, getTicketsid, updateTicketStatus} from '../repository';


export function createApp(db: DatabaseSync): Express{
    const app = express();
    app.use(express.json())

    app.get('/health', (_request: Request, response: Response) => {
        response.status(200).json({
            status: 'ok'
        });
    });

    app.get('/gettickets', (_request: Request, response: Response) => {
        response.json(getTickets(db));
    });

    app.get('/getticket/:id', (_request: Request, response: Response) => {
        const ticket_id = Number(_request.params.id);
        response.json(getTicketsid(db, ticket_id));
    })

    app.patch('/updateticket/:id/status', (_request: Request, response: Response) => {
        const ticket_id = Number(_request.params.id);
        const newStatus = _request.body.status;

        response.json(updateTicketStatus(db, ticket_id,newStatus));
    })

    return app;
};