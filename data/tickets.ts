import { DatabaseSync } from "node:sqlite";

interface TicketSeed {
    customer_name: string;
    status: 'open' | 'in_progress' | 'resolved';
    priority: 'low' | 'medium' | 'high'
}

export function seedDatabase(db: DatabaseSync): void {
    db.exec(`
        CREATE TABLE IF NOT EXISTS tickets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        status TEXT NOT NULL,
        priority TEXT NOT NULL
        )
        `);

    const initialTickets: TicketSeed[] = [
        {customer_name: 'Ben Am', status: 'open', priority: 'medium'},
        {customer_name: 'Charile Steff', status: 'open', priority: 'high'},
        {customer_name: 'George Allan', status: 'open', priority: 'low'},
        {customer_name: 'Merideth Grey', status: 'in_progress', priority: 'medium'},
        {customer_name: 'Ben Alemdia', status: 'resolved', priority: 'high'},
    ];

    const insert = db.prepare('INSERT INTO tickets (customer_name, status, priority) VALUES (?, ?, ?)')

    db.exec('BEGIN TRANSACTION');
    try{
        for(const ticket of initialTickets){
            insert.run(ticket.customer_name, ticket.status, ticket.priority);
        }
        db.exec('COMMIT');
        console.log('Database seeded successfully.');
    }catch(error){
        db.exec('ROLLBACK');
        console.error('FAILED TO SEED DATABSE:', error)
    }


}