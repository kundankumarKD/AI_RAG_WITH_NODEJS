import * as dotenv from "dotenv";
dotenv.config();

import { FaissStore } from "@langchain/community/vectorstores/faiss";
import { OpenAIEmbeddings } from "@langchain/openai";
import { ChatOpenAI } from "@langchain/openai";
import { RetrievalQAChain } from "langchain/chains";

// Step 1: Initialize embeddings
const embeddings = new OpenAIEmbeddings({
  apiKey: process.env.OPENAI_API_KEY,
});

// Step 2: Create FAISS vector store from sample documents
const texts = [
  "Node.js is a JavaScript runtime built on Chrome's V8 engine.",
  "LangChain is a framework for building applications powered by LLMs.",
  "FAISS is a library for efficient similarity search and clustering of dense vectors.",
];

const metadatas = [{ id: 1 }, { id: 2 }, { id: 3 }];

const vectorStore = await FaissStore.fromTexts(texts, metadatas, embeddings);

// Step 3: Setup retriever
const retriever = vectorStore.asRetriever();

// Step 4: Initialize LLM
const model = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  model: "gpt-4o-mini", // or "gpt-3.5-turbo"
});

// Step 5: Build RAG pipeline
const chain = RetrievalQAChain.fromLLM(model, retriever);

// Step 6: Ask questions
const query = "What does node js use and how it works?";
const response = await chain.call({ query });

console.log("Query:", query);
console.log("Answer:", response.text);
