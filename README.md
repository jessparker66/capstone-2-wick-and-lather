# capstone-2-wick-and-lather

A single-page storefront for Wick & Lather, a handmade candle and soap shop, with an AI shop assistant.

## Business theme
Wick & Lather sells hand-poured candles and small-batch soaps in Clayton, NC.

## Links
- Live site: https://jessparker66.github.io/capstone-2-wick-and-lather/
- GitHub repo: https://github.com/jessparker66/capstone-2-wick-and-lather
- Proxy (Render): https://proxy-key-fl7f.onrender.com

## How proxy-key is used
The chat sends each question to my server. The proxy adds my Gemini API key so it knows I'm a authenticated user, and asks the AI for the answer. The key lives in Render's environment variables, and is never revealed on live server.

## What the chatbot can answer
The system prompt gives Wick & Lather's exact products, prices,
hours, and location. It only answers questions about my business and products. It declines
off-topic questions, never invents products or hours, and redirects clients to ask something about the store.

## Challenges completed
- Challenge A: Products from data (products live in a JavaScript array; forEach builds the cards)
- Challenge H: Quick questions (suggestion buttons, and Enter sends the message)
- Challenge G: Theme switch (A button that swaps light and dark mode)