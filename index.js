import 'dotenv/config.js';
import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API sklepu działa pod adresem http://localhost:${PORT}`);
})