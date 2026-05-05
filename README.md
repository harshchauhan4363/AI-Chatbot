# 👕 Madara Uchiha — Wardrobe AI Chatbot

A domain-specific Generative AI chatbot that provides outfit suggestions and styling advice using API-based large language models.

---

## 📌 Overview

This project is an AI-powered chatbot designed for the fashion domain. It interacts with users using natural language and generates structured outfit recommendations, ratings, and styling improvements.

The chatbot is inspired by the personality of *Madara Uchiha*, while maintaining practical and realistic responses. It demonstrates the use of Generative AI, prompt engineering, and API integration in solving real-world problems.

---

## 🚀 Features

* 🎯 Domain-specific chatbot (Fashion & Lifestyle)
* 🧠 Generative AI-based response system
* 🌐 API integration using OpenRouter
* 🗣️ Language detection (English + Hinglish)
* ⚡ Dual modes:

  * Quick Mode (short suggestions + rating)
  * Deep Mode (detailed analysis)
* 📊 Structured output (rating, suggestions, improvements)
* 🔁 Context-aware conversation handling

---

## 🏗️ System Architecture

The system follows a client-server architecture:

User → Frontend → Backend → OpenRouter API → Response → Frontend

* Frontend collects user input
* Backend processes input and generates prompt
* API generates response using AI models
* Response is displayed to the user

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### API

* OpenRouter API (LLaMA, Mistral models)

### Libraries

* dotenv
* cors
* node-fetch

---

## ⚙️ How It Works

1. User enters a query in the chatbot interface
2. Backend processes input (language + mode detection)
3. A structured prompt is generated
4. Prompt is sent to OpenRouter API
5. AI model generates response
6. Response is displayed to the user

---

## 🧠 Prompt Engineering

Prompt engineering is used to control the chatbot’s behavior and ensure structured output.

The prompts define:

* Chatbot role (fashion expert)
* Output format (rating, suggestions, analysis)
* Domain restriction (fashion only)

---

## 📊 Sample Output

### Quick Mode

**Input:** What should I wear for a casual outing?
**Output:**

* Wear a t-shirt with jeans
* Add sneakers for comfort
* Use a light jacket if needed
  **Rating:** 8/10

---

### Deep Mode

**Input:** Analyze my outfit

**Output includes:**

* Rating
* Color Analysis
* Style Analysis
* Mistakes
* Improvements
* Final Verdict

---

## 📉 Limitations

* No long-term memory
* Depends on external API
* Responses may vary slightly

---

## 🔮 Future Enhancements

* User profile and personalization
* Cloud deployment
* Voice interaction
* Improved recommendation system

---

## 📂 Project Structure

```
project/
│── frontend/
│── backend/
│── server.js
│── package.json
│── .env
```

---

## 🔐 Environment Setup

Create a `.env` file in the backend folder and add:

```
OPENROUTER_API_KEY=your_api_key_here
```

---

## ▶️ Installation & Run

```bash
# Clone repository
git clone https://github.com/your-username/project-name

# Go to backend
cd backend

# Install dependencies
npm install

# Run server
node server.js
```

---

## 👨‍💻 Contributors

* Tahkeem ul Haq
* Harsh Chauhan

---

## 📚 Course Information

Course Code: INT 428
Discipline: CSE/IT
Lovely Professional University

---

## 📜 License

This project is developed for academic purposes.

---
