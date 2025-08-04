# 🚀 LLM4Me – Find the right model for your machine.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Your ultimate tool to analyze PC specifications, determine compatibility with cutting-edge AI models from Hugging Face, and discover optimal hardware configurations for your AI projects. Get detailed reports, find the perfect models for your tasks, and compare them side-by-side!

## 🎮 Demo

Check out our live demo at: [llm4me.vercel.app](https://llm4me.vercel.app)

![LLM4Me Demo](public/images/demo.gif)

## ✨ Features

*   **Hardware Compatibility Check:** Input your PC's specifications (RAM, GPU, CPU, Storage, OS) and get a detailed report on how well your hardware can run specific AI models. Includes performance scores, detailed analysis, and personalized recommendations for upgrades or optimizations.
*   **AI Model Finder:** Discover suitable AI models from Hugging Face based on your specific task requirements. Search by task description, explore popular categories, and get tailored recommendations.
*   **Model Comparison:** Add multiple AI models to a comparison table to evaluate their requirements, pros, and cons side-by-side, helping you make informed decisions.
*   **GitHub Repository Finder:** Explore real-world implementations and open-source projects on GitHub where specific AI models are used. See practical applications and learn from the community.
*   **Smart Suggestions:** Get ideas and pre-filled task descriptions to kickstart your AI model search, making it easier to find what you need.
*   **Persistent Configurations:** Save and load your hardware and model analysis configurations for future reference.
*   **Dark/Light Theme:** A toggle to switch between light and dark modes for a comfortable viewing experience.

## 🛠️ Technologies Used

*   **Next.js 14+ (App Router):** A React framework for building full-stack web applications.
*   **React:** For building interactive user interfaces.
*   **Tailwind CSS:** A utility-first CSS framework for rapid styling.
*   **shadcn/ui:** Reusable UI components built with Radix UI and Tailwind CSS.
*   **Vercel AI SDK:** For integrating AI models, specifically using Google Gemini for parsing hardware specs, analyzing model requirements, and generating compatibility reports.
*   **Hugging Face API:** For fetching AI model data and details.
*   **Lucide React:** A collection of beautiful and customizable open-source icons.

## ⚙️ Setup and Installation

Follow these steps to get the project up and running on your local machine.

### Prerequisites

*   Node.js (v18.x or higher)
*   npm, yarn, or pnpm

### 1. Clone the Repository

\`\`\`bash
git clone https://github.com/your-username/llm4me.git # Updated repository name
cd llm4me
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

### 3. Environment Variables

Create a `.env.local` file in the root of your project and add the following environment variables:

\`\`\`env
# Google AI (Gemini) API Key
# Get your API key from: https://aistudio.google.com/app/apikey
GOOGLE_GENERATIVE_AI_API_KEY=YOUR_GOOGLE_GEMINI_API_KEY

# Optional: Hugging Face API Token (for higher rate limits and private models)
# Get your token from: https://huggingface.co/settings/tokens
HUGGINGFACE_API_TOKEN=YOUR_HUGGINGFACE_API_TOKEN
\`\`\`

**Note:** The `HUGGINGFACE_API_TOKEN` is optional but recommended for better performance and access to a wider range of models.

### 4. Run the Development Server

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🚀 Usage

### Compatibility Check

1.  **Hardware Specifications:** Enter a description of your PC's hardware (e.g., "32GB DDR5 RAM, RTX 4090 24GB, AMD Ryzen 9 7950X, 2TB NVMe SSD, Ubuntu 22.04").
2.  **Hugging Face Model:** Provide the full Hugging Face URL or the model name (e.g., `https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.2` or `mistralai/Mistral-7B-Instruct-v0.2`).
3.  Click "Analyze Compatibility" to get a detailed report.

### Find Models

1.  **Quick Categories:** Select a category to get pre-filled task descriptions.
2.  **Describe Your AI Task:** Enter a detailed description of what you want to achieve with an AI model (e.g., "I need a model to analyze customer reviews and extract sentiment").
3.  Click "Find AI Models" to get a list of recommended models.
4.  You can click the `+` button on any recommended model to add it to the "Compare Models" tab.

### Compare Models

*   View models you've added from the "Find Models" tab side-by-side.
*   Compare their hardware requirements, sizes, pros, and cons to make an informed decision.
*   Remove models from the comparison list using the `X` button.

### GitHub Repos

*   Enter a Hugging Face model name or URL to search for related GitHub repositories.
*   Discover open-source projects and real-world implementations of the models.

### Get Ideas

*   Explore popular AI tasks and quick tips for describing your AI task effectively.
*   Click on a popular task to pre-fill the "Describe Your AI Task" input in the "Find Models" tab.

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements, new features, or bug fixes, please open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## 🙏 Acknowledgements

*   [Vercel AI SDK](https://sdk.vercel.ai/)
*   [Hugging Face](https://huggingface.co/)
*   [Next.js](https://nextjs.org/)
*   [Tailwind CSS](https://tailwindcss.com/)
*   [shadcn/ui](https://ui.shadcn.com/)
