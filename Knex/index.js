import express from 'express';
import router from './router.js';

const app = express();
const port = Number(process.env.APP_PORT || 3000);

app.use(express.json());
app.use('/', router);

app.listen(port, () => {
    console.log(`Rodando na porta ${port}.`);
});