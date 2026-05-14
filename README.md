
# AWS AI Quiz Funnel

## Flow Chart
![alt text](flowchart.png)

# Landing Page Screenshots

## Hero page
![alt text](heropage.png)

## Marquee
![alt text](marquee.png)

## Cards
![alt text](section3.png)

## Bottom Page + Footer
![alt text](footer.png)

# Quiz Funnel Screenshots

## Questions
![alt text](<Screenshot 2026-05-14 163041.png>)

## Result Page
![alt text](<Screenshot 2026-05-14 162202.png>)

## 1. Motive of this Project
The goal was to build a highly engaging, modern "AWS AI Quiz Funnel" that guides users through a series of intelligent questions to recommend the perfect AWS architecture stack based on their specific needs (role, scale, budget, technical expertise). It aims to simplify the overwhelming AWS ecosystem (200+ services) into a personalized, interactive, and visually stunning onboarding experience that feels premium and enterprise-ready.

## 2. Approach Used
- **Frontend Core**: Built with **Next.js 14** (App Router) and **React**, styled with **Tailwind CSS**. 
- **Animations & UX**: Integrated **Framer Motion** for high-end interactions, including scroll-linked parallax elements, an expanding circular page loader, a scroll-triggered bidirectional marquee, a dynamic typing effect, and a custom physics-based mouse cursor.
- **Backend AI Engine**: Utilized **Next.js Route Handlers** to interface with the **Groq API**. Groq was chosen for its ultra-low latency LPU inference, providing real-time conversation flows.
- **State Management**: Client-side context flows seamlessly from the landing page to the quiz and results via React state and `sessionStorage`.
- **Design System**: Implemented a responsive layout with a robust Dark/Light mode theme system utilizing CSS variables.

## 3. Handling the Large AWS Catalog (Prompt Engineering)
AWS has over 200 services. Passing the entire detailed catalog to the LLM on every API call would quickly exhaust token limits, increase latency, and cause context window bloat. We solved this with a two-pronged strategy:
1. **The Question Phase**: We *completely removed* the catalog from the `/api/next-question` prompt. The LLM does not need to know the services to ask a clarifying question about the user's needs. This saved ~1,500 tokens per question (15,000 tokens saved per user funnel).
2. **The Recommendation Phase**: For the final `/api/recommend` call, instead of sending the verbose catalog descriptions, we mapped the catalog to a **lean summary array** containing only the bare essentials: `{ id, name, category }`. This reduced the payload by ~80%, giving the LLM just enough context to make accurate selections while keeping tokens minimal.

## 4. APIs
The backend is powered by two lean, serverless Next.js API routes:
* **`/api/next-question`**: Accepts the user's `answers` array and the `questionNumber`. It prompts the LLM to generate the next logical, conversational question with 4 options to further narrow down the user's profile.
* **`/api/recommend`**: Triggered when the quiz is complete. It accepts the full history of 10 answers and the trimmed AWS catalog, prompting the LLM to generate a custom persona, a brief summary, and exactly 3 targeted AWS service recommendations complete with fit scores and "why it fits" justifications.

## 5. Final Result
The resulting application is a production-ready, highly interactive web app:
* **Landing Page**: Features a stunning hero with 3D parallax cubes, a dynamic typing headline, and a bidirectional marquee.
* **Quiz Flow**: A distraction-free, minimalist UI layered over a frosted-glass background. It features a skeleton loading state for seamless transitions between AI questions.
* **Results Dashboard**: A dynamic summary page displaying the user's persona and detailed, card-based service recommendations with animated circular score rings.
* **Global UX**: A custom floating navigation bar, persistent Promo Bar, and a bespoke cursor tie the premium feel together.

## 6. Scalability (Users per Minute)
We utilized the `llama-3.1-8b-instant` model on Groq's Free On-Demand tier. Here is the math for how many users it can handle:

* **Token Math per User**:
  * 10 Questions = ~3,000 tokens (prompt + completion)
  * 1 Recommendation = ~1,500 tokens (prompt + completion)
  * **Total = ~4,500 tokens per user funnel.**
* **Rate Limits (Groq Free Tier)**:
  * Limits: 30 Requests Per Minute (RPM), 500,000 Tokens Per Day (TPD).
* **Capacity**:
  * **Per Minute**: Because of the 30 RPM limit, the API can process 30 individual questions or recommendations per minute. Since a user takes time to read and answer, this translates to handling **~10-15 active users concurrently** clicking through the quiz in any given minute.
  * **Per Day**: The 500,000 TPD limit means the application can handle roughly **~110 complete user funnels per day**.
