# Pizza Dough Calculator WebApp Project Context

**Goal:** Develop a modern, responsive web application that guides users through making different types of pizza dough (Poolish, Biga, Sourdough). The app must be based on the logic found in the provided repository: `https://github.com/DavidDeluxe/ramin-dough-calculator-enhanced`.

**Key Features & Requirements:**
*   **State Management:** Must handle dynamic changes across multiple steps (Style Selection $\rightarrow$ Settings Input $\rightarrow$ Instructions Update).
*   **Flow:** User starts by selecting a style (Poolish, Biga, Sourdough), then inputs parameters (Date/Time, Portions, Hydration, Salt %).
*   **Dynamic Output:** Real-time updates to step measurements and timing are critical.
*   **Persistence:** Implementation of robust auto-save using `localStorage` for session continuity across browser sessions.
*   **Toppings Section:** A dedicated, linked page/section for pizza topping ideas with filtering capability.
*   **UX Features:** Dark mode (system/manual toggle) and Screen Wake Lock control.

**Tech Stack:**
*   **Frontend:** React + TypeScript
*   **Styling:** Tailwind CSS or styled-components
*   **State Management:** Zustand or Redux Toolkit
*   **Data Visualization:** Recharts for fermentation timeline visualization