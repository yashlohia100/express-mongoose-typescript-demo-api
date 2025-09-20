import { app } from './app.js';
import { connectToDatabase } from './database/mongodb.js';

await connectToDatabase();

const port = 8000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
