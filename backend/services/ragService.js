
const retrieveChunks = require('./retrievalService');
const generateAnswer = require('./llmService');

const getRAGAnswer = async (question, documentId) => {

    // Step 1: Retrieve relevant chunks from ChromaDB
    const chunks = await retrieveChunks(question, documentId);

    // Step 2: Check if relevant chunks were found
    if (!chunks.length) {
        return "I couldn't find relevant information in this PDF.";
    }

    // Step 3: Convert chunks into context
    const context = chunks.join('\n\n');

    // Step 4: Generate answer using Groq
    const answer = await generateAnswer(question, context);

    return answer;
};

module.exports = getRAGAnswer;
