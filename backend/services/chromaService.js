const { ChromaClient } = require('chromadb');

const client = new ChromaClient({
    path: 'http://localhost:8000'
});

const connectChroma = async () => {
    try {
        await client.heartbeat();

        console.log('ChromaDB Connected Successfully!');

    } catch (error) {
        console.log('ChromaDB Connection Failed:', error.message);
    }
};

const getCollection = async () => {
    const collection = await client.getOrCreateCollection({
        name: 'pdf_chunks'
    });

    return collection;
};


module.exports = {
    client,
    connectChroma,
    getCollection
};