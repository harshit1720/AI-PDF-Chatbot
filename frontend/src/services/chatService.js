const askQuestion = async (question, documentId) => {

    const response = await fetch('http://localhost:5000/api/chat/ask', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            question: question,
            documentId: documentId
        })
    });

    const data = await response.json();

    return data;
};

export default askQuestion;