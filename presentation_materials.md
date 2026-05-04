# Supply Chain AI Agent - Presentation Script (6-7 Minutes)

## Part 1: AI Agent Architecture Diagram
*You can use screenshot tools to capture this diagram and paste it into your presentation slides.*

```mermaid
sequenceDiagram
    participant User
    participant LLM Orchestrator (Python)
    participant Supply Chain Database
    participant Kimi-k2.5 (LLM)

    User->>LLM Orchestrator (Python): Natural Language Query: "Analyze top product stock"
    
    rect rgb(240, 230, 255)
        Note right of LLM Orchestrator (Python): Autonomous Agent Loop (Function Calling)
        LLM Orchestrator (Python)->>Kimi-k2.5 (LLM): Inject System Prompt + Schema + Tool Definitions
        Kimi-k2.5 (LLM)-->>LLM Orchestrator (Python): AI Decision: Needs Data. Triggers `run_read_only_query`
        LLM Orchestrator (Python)->>Supply Chain Database: Execute AI-Generated SQL Query
        Supply Chain Database-->>LLM Orchestrator (Python): Return Structured Raw Data (JSON)
        LLM Orchestrator (Python)->>Kimi-k2.5 (LLM): Feed Raw Data back into Context Window
    end

    Kimi-k2.5 (LLM)-->>LLM Orchestrator (Python): Synthesize Final Analytical Insight
    LLM Orchestrator (Python)-->>User: Stream Natural Language Answer
```

---

## Part 2: Presentation Script (~6 to 7 Minutes)

*Read this script during your demo. Text in **[brackets]** are instructions for what you should be doing on screen. The timings are estimates—remember to speak slowly and clearly!*

### 1. Introduction & The AI Problem (0:00 - 1:00)
"Hello everyone, today our team will be presenting our AI Essential project: an **Autonomous Supply Chain AI Agent**. 

One of the biggest challenges in Enterprise AI today is that Large Language Models—like ChatGPT—are inherently disconnected from a company's private, real-time data. If you ask a standard AI about your company's current inventory levels or shipping delays, it will hallucinate or say it doesn't know. 

Our team wanted to solve this. We set out to build an AI system that doesn't just generate text, but actually acts as an intelligent data analyst capable of reasoning over complex, multi-dimensional logistics data."

### 2. The Solution: NLP to SQL & Agentic AI (1:00 - 2:30)
"To achieve this, we moved beyond basic prompting and built what is known as an **Agentic AI workflow**. 

Instead of treating the AI as a simple chatbot, we gave it agency. This is what we mean by **Agentic AI**—a system where the AI acts autonomously, making decisions and using external tools to solve complex problems, rather than just generating text. We are utilizing the **Kimi-k2.5** Large Language Model as the 'brain' of our operation. 

To ground our AI in reality, we sourced a comprehensive **Supply Chain Analysis dataset from Kaggle**. We ingested this rich CSV data—which tracks product SKUs, shipping carriers, and manufacturing defect rates—into a local SQLite database. 

Here is how our AI pipeline works: We engineered a Python orchestrator that first injects a highly specific System Prompt, teaching the AI that it is a supply chain expert. We then dynamically feed the AI our Kaggle dataset's schema—the exact structure of our tables.

Most importantly, we equipped the AI with tools via a technique called **Function Calling**. Function Calling is exactly what it sounds like: we gave the LLM a list of Python functions it is allowed to 'call' or trigger. When the AI realizes it cannot answer a question using its pre-trained knowledge, it pauses its generation and 'calls' our database tool. It writes a SQL query, asks our Python environment to execute it against our private SQLite database, and then synthesizes a final answer from the results."

### 3. Overcoming AI Hallucinations (2:30 - 3:30)
**[Action: Show Slide with the Architecture Diagram]**

"Let’s look at the Architecture Diagram. This loop you see in purple is the critical part. 

This loop is how we completely eliminate AI hallucinations. Because the AI is forced to write a query, fetch raw JSON data, and inject that data back into its context window *before* speaking to the user, every number it provides is grounded in absolute mathematical reality. 

It is performing a highly specialized form of **Retrieval-Augmented Generation, or RAG**. RAG is a method of preventing hallucinations by 'retrieving' real facts and giving them to the AI before it speaks. While most RAG systems retrieve unstructured text from PDFs, our system retrieves strictly structured data from relational databases. It translates Natural Language into SQL, and SQL back into Natural Language."

### 4. Live Demonstration (3:30 - 5:00)
**[Action: Open your chat interface in the browser]**

"Let's see the AI Agent's reasoning capabilities in action. We built a simple interface to interact with our Python orchestrator."

**[Action: Type Question 1]**
**Question 1:** *"Can you list our top 3 most expensive products and show their current stock levels?"*
"Notice how fast the response streams in. In those few seconds, the AI parsed the English grammar, mapped 'expensive' to the 'price' column, mapped 'stock levels' to our inventory tables, executed the query, and formatted the result."

**[Action: Type Question 2]**
**Question 2:** *"Which shipping carrier is costing us the most on average?"*
"Here, we are testing the AI's ability to perform mathematical aggregations. The AI successfully wrote a SQL `GROUP BY` clause and an `AVERAGE` function on the fly. It didn't guess the carrier; it calculated it."

**[Action: Type Question 3]**
**Question 3:** *"Are there any suppliers we should be worried about regarding defect rates?"*
"This is our favorite example. We didn't ask a direct math question. We asked an open-ended, analytical question: 'who should we be worried about?'. The AI had to define what 'worried' means in this context, realize it needed to look at defect rates, sort them in descending order, and provide actionable business advice based on the data."

### 5. AI Safety Guardrails (5:00 - 6:00)
**[Action: Switch back to your presentation slides]**

"Giving an AI the ability to autonomously write and execute database queries is inherently dangerous. If the model hallucinates a malicious command, it could execute a SQL injection or drop our entire database.

To ensure AI safety, our team engineered a strict deterministic guardrail layer. Even though the AI operates autonomously, our Python orchestrator inspects every single query the AI generates before executing it. We use regular expressions to ensure the AI's generated code strictly begins with a `SELECT` or `WITH` statement. If the AI attempts a destructive action, it is immediately blocked at the execution layer."

### 6. Conclusion & Future of AI Agents (6:00 - 7:00)
"In conclusion, this project taught our team how to orchestrate complex AI behaviors. We learned that the true power of Large Language Models isn't just in writing emails or essays—it's in acting as reasoning engines that can command external tools.

By successfully implementing Agentic Function Calling, we proved that AI can safely and accurately democratize access to complex data. If we had more time, we would expand the agent's toolset, allowing it to not just read data, but perhaps use a 'predictive ML tool' to forecast future supply chain delays.

Thank you so much for your time. Our team would be happy to answer any questions about our prompt engineering or agent architecture!"

---

## Part 3: Terminology Cheat Sheet (For Your Team)
*If the professors or judges ask you what these terms mean during Q&A, use these definitions:*

- **Agentic AI:** An AI system that has "agency." Instead of just chatting, it can plan, make decisions, and execute actions using external tools.
- **Function Calling:** A capability of modern LLMs where the model can output a structured request (like JSON) to trigger a specific function in your code (e.g., triggering a database search).
- **RAG (Retrieval-Augmented Generation):** A technique to improve AI accuracy. You "Retrieve" facts from a database, "Augment" the AI's prompt with those facts, and then let it "Generate" its answer.
- **NLP to SQL:** Natural Language Processing to SQL. The process of taking a human sentence ("Show me the top products") and translating it into a database query (`SELECT * FROM products LIMIT 5`).
- **Hallucination:** When an AI confidently invents false information because it doesn't actually know the answer. We prevent this by forcing it to read the database first.
- **System Prompt:** The hidden instructions given to the AI behind the scenes that define its personality, rules, and boundaries (e.g., "You are a supply chain expert...").
