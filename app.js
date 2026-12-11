// code repris de la ressource de cours : https://blog.postman.com/how-to-create-a-rest-api-with-node-js-and-express/#step-3-create-a-basic-server
const express = require('express');
const app = express();

app.use(express.json());

app.get('/status', (req, res) => {
  res.json({
    status: 'Running',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));