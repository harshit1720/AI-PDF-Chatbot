const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { connectDB } = require("./config/db");
const pdfRoutes = require("./routes/pdfRoutes");
const chatRoutes = require('./routes/chatRoutes');
const { connectChroma, getCollection } = require("./services/chromaService");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use("/api/pdf", pdfRoutes);
app.use('/api/chat', chatRoutes);

app.get("/", (req, res) => {
  res.send("AI PDF Chatbot API is running!");
});

const startServer = async () => {
  await connectDB();
  await connectChroma();

  const collection = await getCollection();

  console.log("Collection ready:", collection.name);

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();


/* 
to start the project run all three server seperatly in three different terminals 

python
1.
source venv/bin/activate  # On Windows use `venv\Scripts\activate` or .\python_service\env\Scripts\Activate.ps1
2. then in python terminal run :- uvicorn main:app --reload --port 8001 --app-dir python_service

then chormaDB server :- chroma run --path ./chroma_data --host 127.0.0.1 --port 8000

node :- npm run dev 

*/
