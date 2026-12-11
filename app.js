/*
*
* code repris de la ressource de cours : https://blog.postman.com/how-to-create-a-rest-api-with-node-js-and-express/#step-3-create-a-basic-server et enrichi par mes recherches
* 
*/

require('dotenv').config();
const express = require('express');
const routes = require('./routes/indexRoutes.js');
const db = require('./db/db.js');

const app = express();

//Pour utiliser les routes 
app.use(routes);

//On teste la connection à la bdd
db.sync()
.then((console.log("Connexion OK")))
.catch(error => console.log(error));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




/*
app.use(express.json());

app.get('/status', (req, res) => {
  res.json({
    status: 'Running',
    timestamp: new Date().toISOString()
  });
});
*/
