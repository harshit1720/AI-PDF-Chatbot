const generateEmbedding = async (text) => {

    const response = await fetch('http://localhost:8001/embed', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            text: text
        })
    });

    if (!response.ok) {
        throw new Error('Embedding service failed');
    }

    const data = await response.json();

    return data.embedding;
};

module.exports = generateEmbedding;