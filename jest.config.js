module.exports = {
  // Environnement de test
  testEnvironment: 'node',

  // Pattern des fichiers de test
  testMatch: ['**/__tests__/**/*.test.js', '**/*.test.js'],

  // Ignorer les dossiers
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],

  // Coverage (optionnel)
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/index.js',
  ],

  // Timeout par défaut (utile pour les tests BDD)
  testTimeout: 10000,

  // Variables d'environnement pour les tests
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
}