# Next.js Authentication App

A modern, full-featured authentication system built with **Next.js 15**, **Better Auth**, **Tailwind CSS**, and **shadcn/ui**.

## 🚀 Features

- ✅ **Next.js 15** with App Router
- ✅ **TypeScript** for type safety
- ✅ **Better Auth** for secure authentication
- ✅ **shadcn/ui** for beautiful, accessible components
- ✅ **Tailwind CSS v4** for styling
- ✅ Email/Password authentication
- ✅ User profile management
- ✅ Modern, responsive UI with gradient backgrounds
- ✅ Dark mode support

## 📦 Tech Stack

- **Framework**: Next.js 15
- **Authentication**: Better Auth
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Icons**: Lucide React

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

The project is already set up with all dependencies installed. To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file in the root directory (copy from `.env.example`):

```env
# Database URL for Better Auth
DATABASE_URL=file:./db.sqlite

# Better Auth Secret (generate a random string for production)
BETTER_AUTH_SECRET=your-secret-key-change-this-in-production

# Better Auth URL
BETTER_AUTH_URL=http://localhost:3000
```

**Important**: Generate a secure random string for `BETTER_AUTH_SECRET` in production!

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...all]/
│   │           └── route.ts      # Better Auth API routes
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── signup/
│   │   └── page.tsx              # Signup page
│   ├── profile/
│   │   └── page.tsx              # User profile page
│   ├── layout.tsx
│   ├── page.tsx                  # Home/landing page
│   └── globals.css
├── components/
│   ├── auth/
│   │   ├── login-form.tsx        # Login form component
│   │   ├── signup-form.tsx       # Signup form component
│   │   └── user-profile.tsx      # User profile component
│   └── ui/                       # shadcn/ui components
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── label.tsx
└── lib/
    ├── auth.ts                   # Better Auth server config
    ├── auth-client.ts            # Better Auth client config
    └── utils.ts                  # Utility functions
```

## 🎨 Pages

- **`/`** - Landing page with features and quick links
- **`/login`** - User login page
- **`/signup`** - User registration page
- **`/profile`** - User profile and account management

## 🔐 Authentication Features

### Current Implementation

- Email/Password authentication
- User registration with validation
- User login
- Session management
- User profile display
- Sign out functionality

### Extending Authentication

Better Auth supports many additional features that can be easily added:

- Social authentication (GitHub, Google, etc.)
- Email verification
- Password reset
- Two-factor authentication
- Session management
- Role-based access control

Check the [Better Auth documentation](https://www.better-auth.com) for more details.

## 🎨 UI Components

This project uses shadcn/ui components. To add more components:

```bash
npx shadcn@latest add [component-name]
```

Available components: button, input, card, label, form, dialog, dropdown-menu, and many more.

## 📝 Database Setup

By default, this project uses SQLite for simplicity. For production, you should use a more robust database:

### PostgreSQL Example

1. Install the PostgreSQL adapter:
```bash
npm install pg
```

2. Update `src/lib/auth.ts`:
```typescript
export const auth = betterAuth({
  database: {
    provider: "postgres",
    url: process.env.DATABASE_URL,
  },
  // ... rest of config
});
```

3. Update your `.env.local`:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

This app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Better Auth Documentation](https://www.better-auth.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - feel free to use this project for your own purposes.
