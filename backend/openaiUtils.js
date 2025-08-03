require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function getShortlist(job_desc, cvs) {
    const prompt = `You are an expert recruiter. Given the job description:\n${job_desc}\nFor each candidate CV below, decide if it is a good match (Yes/No) and why.`;
    const results = [];
    for (let i = 0; i < cvs.length; i++) {
        const cv = cvs[i];
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo", // update the model if required
            messages: [
                { role: "system", content: "You are an expert recruiter." },
                { role: "user", content: `${prompt}\nCV #${i + 1}:\n${cv}\n` }
            ],
            max_tokens: 150
        });
        results.push({
            cv_index: i,
            llm_decision: response.choices[0].message.content
        });
    }
    return results;
}

module.exports = { getShortlist };
