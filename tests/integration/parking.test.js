const request = require('supertest');
const app = require('../../app.js');

describe('GET /parking', () => {
  it('devrait retourner 200 et la liste des parkings', async () => {
    const response = await request(app)
      .get('/parking')
      .expect(200)
      .expect('Content-Type', /json/);

    expect(Array.isArray(response.body)).toBe(true);
  });
});