// Imports Supertest to test HTTP requests
const request = require('supertest');

// Imports the Express app without starting the server
const app = require('../server/app');

// Tests the GET /foods endpoint
describe('GET /foods', () => {
    test('should return all 5 food items', async () => {
        const response = await request(app).get('/foods');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(5);
    });
});