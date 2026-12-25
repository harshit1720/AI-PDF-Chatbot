/*Is controller ka kaam user ka question receive karna aur RAG service ko call karna hoga*/
const getRAGAnswer = require('../services/ragService');



const askQuestion = async (req, res) => {
    try {

        const { question, documentId } = req.body;

        // Check required fields
        if (!question || !documentId) {
            return res.status(400).json({
                message: 'Question and documentId are required'
            });
        }

        // Get answer from RAG service
        const answer = await getRAGAnswer(question, Number(documentId));

        res.status(200).json({
            question: question,
            answer: answer
        });

    } catch (error) {
        console.error('Chat Error:', error);

        res.status(500).json({
            message: 'Failed to generate answer',
            error: error.message
        });
    }
};

module.exports = { askQuestion };
