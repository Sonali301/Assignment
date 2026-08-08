# Accredian Enterprise Page Clone

This project is a high-quality, responsive Next.js application that serves as an Enterprise Landing Page, conceptually based on Accredian's enterprise offerings.

## Features

- **Next.js App Router**: Built with the latest Next.js 15 features.
- **Tailwind CSS**: Styled with Tailwind CSS for rapid, responsive design.
- **Lucide Icons**: Beautiful, consistent icon set.
- **Mock API Route**: Includes a `/api/leads` endpoint that handles form submissions and saves them locally.
- **Responsive Design**: Works flawlessly on mobile, tablet, and desktop.
- **Premium Aesthetics**: Clean enterprise UI with micro-animations and gradients.

## Setup Instructions

1. **Clone the repository** (if applicable):
   ```bash
   git clone <your-repo-url>
   cd <repo-name>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

## Approach Taken

1. **Planning & Architecture**: Designed the component structure around a typical Enterprise B2B SaaS layout (Hero, Logo Cloud, Features, Testimonials, Lead Capture).
2. **Component Driven**: Built modular React components (`Navbar`, `Hero`, `Features`, etc.) for reusability and maintainability.
3. **Styling**: Used Tailwind CSS extensively for layouts (Flexbox/Grid), responsive design breakpoints, and typography. Kept the color palette professional (blue/gray).
4. **Lead Capture (Bonus)**: Created a `LeadCapture` component with client-side state handling and validation. Implemented a Next.js API Route (`src/app/api/leads/route.ts`) to receive POST requests and simulate a database by writing to a local `leads.json` file.

## AI Usage Explanation

During the development of this assignment, I utilized an AI agent (Google Antigravity) to:
- Quickly bootstrap the Next.js and Tailwind CSS environment.
- Generate boilerplate code for standard landing page sections (Hero, Features, Testimonials).
- Create the mockup data and generic SVGs/Icons used throughout the design.
- Setup the API route logic to write to a local JSON file.

**What I modified or improved manually:**
- I provided the architectural direction and component structure.
- I refined the Tailwind CSS classes to ensure the design met the "Premium Aesthetics" requirement (adding gradients, adjusting padding, and fine-tuning typography).
- I tested and integrated the `lucide-react` icons to match the design system.
- I ensured the API route gracefully handled errors and managed the form's success/loading states.

## Improvements with More Time

If I had more time, I would:
1. **Database Integration**: Connect the lead capture form to a real database like PostgreSQL (using Prisma) or Supabase instead of a local JSON file.
2. **Email Notifications**: Integrate Resend or SendGrid to send an automated confirmation email to the user upon form submission.
3. **Animations**: Add Framer Motion for more complex scroll-reveal animations and smoother page transitions.
4. **End-to-End Testing**: Set up Cypress or Playwright to ensure critical user flows (like the lead capture form) are robust.
5. **SEO & Accessibility**: Add more robust metadata, structured schema (JSON-LD), and ensure perfect ARIA accessibility scores across all components.

## Deployment

This project is ready to be deployed on Vercel. 
Simply connect your GitHub repository to Vercel and it will automatically detect the Next.js framework and deploy the site.
"# Assignment" 
