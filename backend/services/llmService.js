
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const generateAnswer = async (question, context) => {

    const completion = await groq.chat.completions.create({

        messages: [
            {
                role: 'system',
                content: `You are an AI PDF assistant.
                Answer the user's question using only the provided PDF context.
                If the answer is not available in the context,
                clearly say that the PDF does not contain this information.`
            },
            {
                role: 'user',
                content: `
                PDF Context:
                ${context}

                Question:
                ${question}
                `
            }
        ],

        model: 'openai/gpt-oss-120b',
        temperature: 0.3
    });

    return completion.choices[0].message.content;
};

module.exports = generateAnswer;
