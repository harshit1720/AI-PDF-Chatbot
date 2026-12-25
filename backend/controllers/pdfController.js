
const extractText = require("../services/pdfService");
const splitText = require("../services/chunkService");
const { pool } = require("../config/db");
const generateEmbedding = require("../services/embeddingService");
const { getCollection } = require("../services/chromaService");

const uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF file",
      });
    }

    // Step 1: Extract PDF text
    const extractedText = await extractText(req.file.buffer);

    // Step 2: Generate chunks
    const chunks = splitText(extractedText);

    // Step 3: Generate embeddings using Python
    const embeddings = [];

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await generateEmbedding(chunks[i]);
      embeddings.push(embedding);
    }

    // Step 4: Get ChromaDB collection
    const collection = await getCollection();

    // Step 5: Save PDF details in MySQL
    const [result] = await pool.execute(
      `INSERT INTO documents (file_name, extracted_text)
       VALUES (?, ?)`,
      [req.file.originalname, extractedText]
    );

    const documentId = result.insertId;

    // Step 6: Save chunks in MySQL
    for (let i = 0; i < chunks.length; i++) {
      await pool.execute(
        `INSERT INTO document_chunks
         (document_id, chunk_text, chunk_index)
         VALUES (?, ?, ?)`,
        [documentId, chunks[i], i]
      );
    }

    // Step 7: Save chunks and embeddings in ChromaDB
    await collection.add({
      ids: chunks.map((_, i) => `doc_${documentId}_chunk_${i}`),
      embeddings: embeddings,
      documents: chunks,
      metadatas: chunks.map((_, i) => ({
        documentId: documentId,
        chunkIndex: i
      }))
    });

    // Step 8: Send response
    res.status(200).json({
      message: "PDF uploaded successfully",
      documentId: documentId,
      fileName: req.file.originalname,
      totalChunks: chunks.length,
    });

  } catch (error) {
    console.error("PDF Upload Error:", error);

    res.status(500).json({
      message: "Failed to upload PDF",
      error: error.message,
    });
  }
};

module.exports = { uploadPDF };
