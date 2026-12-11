const { Router } = require('express');
const parkingRoutes = require('./parkingRoutes');
const placeRoutes = require('./placeRoutes');

const router = Router(); //On crée une nouvelle instance de Router qui regroupera les deux entités

router.use('/parking', parkingRoutes); //les requêtes qui arrivent commençant par '/parking' seront redirigées vers le routeur de parking
router.use('/place', placeRoutes); // idem pour les requêtes '/place'
// comme les entité 'parking' et 'place' sont déja nommé ici, on les supprimes dans les fichiers parkingRoutes et placeRoutes pour ne pas avoir de doublon dans l'url

module.exports = router;