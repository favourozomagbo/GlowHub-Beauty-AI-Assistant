# GlowHub Beauty AI Customer Assistant 💜

An AI-powered beauty customer service assistant that combines **Full-Stack Development** and **AI Automation** to help customers discover beauty products, get recommendations, make orders, and access human support.

## 🌸 Project Overview

GlowHub is a fictional beauty brand created to demonstrate how web development and AI automation can work together to improve customer experience and business operations.

The application provides an interactive chatbot connected to an automated backend powered by Flask and Make.com.

## ✨ Key Features

- **AI Customer Support:** Answers customer questions using a dedicated knowledge base.
- **Product Recommendations:** Searches the product catalogue and recommends suitable products.
- **Lead Management:** Captures customer information and classifies leads as Cold, Warm, or Hot.
- **Order Management:** Collects customer order details and records confirmed orders.
- **Google Sheets Integration:** Stores and manages products, leads, and orders.
- **Human Support Escalation:** Sends customer support requests to Telegram.
- **Customer Contact Collection:** Collects customer contact details before escalating support requests.
- **Payment Verification:** Leaves payment verification to human staff.

## 🛠️ Technologies Used

### Full-Stack Development
- HTML5
- CSS3
- JavaScript
- Python
- Flask

### AI Automation
- Make.com
- Make AI Agent
- Google Sheets
- Telegram Bot
- AI Knowledge Base

## ⚙️ How It Works

1. Customers interact with the GlowHub chatbot through the web interface.
2. JavaScript sends their messages to the Flask backend.
3. Flask securely forwards the requests to a Make.com webhook.
4. The AI Agent processes the request using its knowledge base and connected tools.
5. Google Sheets stores customer leads and orders.
6. Telegram receives notifications when human support is required.
7. The AI Agent sends the response back to the chatbot.

## 📸 Project Screenshots

### 1. Chatbot Interface

![GlowHub Chatbot](screenshots/chatbot-interface1.png)

![GlowHub Chatbot](screenshots/chatbot-interface2.png)


### 2. Make.com Automation Workflow

![Automation Workflow](screenshots/automation-workflow.png)

### 3. AI Agent Configuration

![AI Agent](screenshots/ai-agent.png)

### 4. Google Sheets Integration

**Products**

![Products Sheet](screenshots/products-sheet.png)

**Leads**

![Leads Sheet](screenshots/leads-sheet.png)

**Orders**

![Orders Sheet](screenshots/orders-sheet.png)

### 5. Human Support Integration

![Telegram Support](screenshots/telegram-support.png)

## 🚀 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/favourozomagbo/GlowHub-Beauty-AI-Assistant.git
```

### 2. Navigate into the project folder

```bash
cd GlowHub-Beauty-AI-Assistant
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project folder and add:

```env
MAKE_WEBHOOK_URL=your_make_webhook_url
```

Replace the placeholder with your own Make.com webhook URL.

### 5. Start the application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

## 🔐 Security

- Environment variables are stored in `.env`.
- The `.env` file is excluded from GitHub using `.gitignore`.
- The Make.com webhook URL is handled by the Flask backend instead of being exposed in frontend JavaScript.
- Payment verification is handled by a human.

## 🎯 Project Purpose

This project demonstrates the integration of frontend development, backend development, AI agents, business data management, and workflow automation in a practical customer service application.

**Built as a Full-Stack Development and AI Automation portfolio project.**