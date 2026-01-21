import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const port: number = 3000;

// type route
app.get('/', (req: Request, res: Response) => {
    res.send('Hello from Express + TypeScript!');
});

// type route with params
app.get('/user/:id', (req: Request<{ id: string }>, res: Response) => {
    const userId: string = req.params.id;
    res.send(`User ID: ${userId}`);
});


app.listen(port, (): void => {
    console.log(`Server is running at http://localhost:${port}`);
});