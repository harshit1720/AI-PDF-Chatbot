
const generateEmbedding = require('./embeddingService');
const { getCollection } = require('./chromaService');

const retrieveChunks = async (question, documentId) => {

    // Step 1: Convert user question into embedding
    const questionEmbedding = await generateEmbedding(question);

    // Step 2: Get ChromaDB collection
    const collection = await getCollection();

    // Step 3: Search similar chunks
    const results = await collection.query({
        queryEmbeddings: [questionEmbedding],
        nResults: 3,
        where: {
            documentId: documentId
        }
    });

    // Step 4: Return matching chunks
    return results.documents[0] || [];
};

module.exports = retrieveChunks;
