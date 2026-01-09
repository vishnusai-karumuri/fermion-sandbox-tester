# Fermion Code Sandbox Tester

A custom front-end interface for testing code with [Fermion's coding sandbox](https://docs.fermion.app/coding-sandbox/introduction). This Next.js application provides a clean, modern interface for writing and executing code securely.

## Features

- **Multiple Language Support**: JavaScript, Python, Java, C++, Go, and Rust
- **Monaco Editor**: Professional code editor with syntax highlighting
- **Real-time Execution**: Execute code using Fermion's secure sandbox
- **Clean UI**: Modern, responsive design with dark mode support

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fermion-sandbox-tester
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env.local` file in the root directory:
```bash
# Fermion API Configuration
# Get your API key from Fermion Dashboard -> School Setting -> API Access
FERMION_API_KEY=your_api_key_here
```

Get your API key from your Fermion Dashboard: **School Setting** → **API Access**. Learn more in the [Fermion documentation](https://docs.fermion.app/coding-sandbox/getting-started).

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
