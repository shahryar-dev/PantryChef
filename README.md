# PantryChef 🍳

An AI-powered React Native application that transforms a simple photo of your fridge ingredients into actionable recipe suggestions. 

By chaining multimodal AI vision with a structured food data API, PantryChef eliminates the friction of manual ingredient entry and helps users figure out what to cook with exactly what they have on hand.

## ✨ Key Features

* **Multimodal AI Vision:** Integrates Google's Gemini 2.5 Flash model to instantly identify raw ingredients from user-captured photos.
* **Dynamic Recipe Generation:** Passes AI-extracted data to the Spoonacular REST API to fetch highly relevant recipes, including a breakdown of "used" vs. "missing" ingredients.
* **Native Hardware Integration:** Utilizes `expo-image-picker` for seamless cross-platform camera and gallery access.
* **Resilient Architecture:** Features custom auto-retry logic with staggered delays to gracefully handle API rate limits and server congestion.
* **Modern Navigation:** Built with Expo Router for scalable, file-based routing.

## 🛠️ Tech Stack

* **Frontend:** React Native, Expo (Router)
* **AI Model:** Google Gemini 2.5 Flash API
* **Data API:** Spoonacular Recipe API
* **State & Async:** React Hooks, Promises, Custom Fetch Pipelines

## 📱 Screenshots

<div align="center">
  <img src="./screenshots/home.png" alt="Home Screen" width="30%" />
  &nbsp;&nbsp;&nbsp;
  <img src="./screenshots/camera.png" alt="Camera Integration" width="30%" />
  &nbsp;&nbsp;&nbsp;
  <img src="./screenshots/results.png" alt="Recipe Results" width="30%" />
</div>

## 🚀 Getting Started

To run this project locally, you will need Node.js and the Expo CLI installed.

### 1. Clone the repository
```bash
git clone [https://github.com/shahryar-dev/PantryChef.git](https://github.com/shahryar-dev/PantryChef.git)
cd PantryChef
```