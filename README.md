# AI PDF Chatbot

An AI-powered PDF chatbot that allows users to upload PDF documents and ask questions based on their content using Retrieval-Augmented Generation (RAG).

## Features

- Upload and process PDF documents.
- Extract text and split it into chunks.
- Generate embeddings using Sentence Transformers.
- Store and retrieve document embeddings using ChromaDB.
- Ask questions about uploaded PDFs.
- Generate context-aware answers using Groq LLM.
- View PDF documents alongside the AI chat interface.

## Tech Stack

**Frontend:** React.js, Vite, CSS

**Backend:** Node.js, Express.js

**AI Service:** Python, FastAPI, Sentence Transformers

**Vector Database:** ChromaDB

**Database:** MySQL

**LLM:** Groq API

## Project Architecture

1. User uploads a PDF through the React frontend.
2. Node.js backend extracts text from the PDF.
3. Extracted text is divided into smaller chunks.
4. Python FastAPI generates embeddings using Sentence Transformers.
5. ChromaDB stores the embeddings.
6. When a user asks a question, relevant chunks are retrieved.
7. Retrieved context is sent to the Groq LLM.
8. The AI generates an answer based on the PDF content.

## Project Setup

Setup instructions and environment variables will be documented here.

## Note

This project is built for learning and demonstrating Retrieval-Augmented Generation (RAG) with a full-stack application.