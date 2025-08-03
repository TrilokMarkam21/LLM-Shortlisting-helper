const request = require('supertest');
const app = require('../index');

describe('POST /shortlist', () => {
  it('should process and return a shortlist', async () => {
    const response = await request(app)
      .post('/shortlist')
      .send({
        job_desc: "NLP engineer with LLM & Python experience.",
        cvs: ["AI engineer with Python, LLM", "HR specialist"]
      });
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('shortlisted');
  });
});
