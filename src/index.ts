import { DatabaseSync } from "node:sqlite";
import {createApp} from "./app.ts"
import { seedDatabase } from "../data/tickets.ts";

const db = new DatabaseSync('./data.db');
const app = createApp(db);

seedDatabase(db);

app.listen(3000, () => {
    console.log('Server running on local http://localhost:3000');
})
