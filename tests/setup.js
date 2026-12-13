// tests/setup.js
// Variables d'environnement pour les tests
process.env.NODE_ENV = 'test'
process.env.DATABASE_URL = 'file:./test.db' // BDD de test séparée
process.env.JWT_SECRET = 'test-secret-key'

// Nettoyer la BDD avant chaque test
beforeEach(async () => {
  // Réinitialiser la BDD (voir plus bas)
})

// Fermer Prisma après tous les tests
afterAll(async () => {
  await prisma.$disconnect()
})