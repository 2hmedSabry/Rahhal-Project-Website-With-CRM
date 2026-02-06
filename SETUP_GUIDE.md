# Better Auth Setup Guide

## ✅ Installation Complete!

Your Next.js application with Better Auth, shadcn/ui, and Tailwind CSS is now fully installed and configured.

## 🎯 What's Been Installed

### Core Technologies
- ✅ **Next.js 15** - Latest version with App Router
- ✅ **TypeScript** - Full type safety
- ✅ **Tailwind CSS v4** - Modern styling
- ✅ **Better Auth** - Authentication library
- ✅ **shadcn/ui** - Beautiful UI components

### UI Components Installed
- ✅ Button
- ✅ Input
- ✅ Card
- ✅ Label

### Auth Components Created
- ✅ Login Form (`/components/auth/login-form.tsx`)
- ✅ Signup Form (`/components/auth/signup-form.tsx`)
- ✅ User Profile (`/components/auth/user-profile.tsx`)

### Pages Created
- ✅ Landing Page (`/`)
- ✅ Login Page (`/login`)
- ✅ Signup Page (`/signup`)
- ✅ Profile Page (`/profile`)

## 🚀 Next Steps

### 1. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy the example file
cp .env.example .env.local
```

Then edit `.env.local` and update the values:

```env
# Database URL - SQLite for development
DATABASE_URL=file:./db.sqlite

# Generate a secure random string for production!
# You can use: openssl rand -base64 32
BETTER_AUTH_SECRET=your-secret-key-change-this-in-production

# Your app URL
BETTER_AUTH_URL=http://localhost:3000
```

### 2. Initialize the Database

Better Auth will automatically create the necessary database tables on first run. However, you may want to run migrations manually:

```bash
# Install Better Auth CLI (optional)
npm install -D @better-auth/cli

# Generate migration files
npx better-auth migrate
```

### 3. Test the Authentication Flow

The dev server is already running at `http://localhost:3000`. Test the following:

1. **Visit the homepage** - See the landing page
2. **Click "Get Started"** - Navigate to signup
3. **Create an account** - Test the registration flow
4. **Sign in** - Test the login flow
5. **Visit `/profile`** - See your user profile

### 4. Customize the Auth Configuration

Edit `src/lib/auth.ts` to add more features:

```typescript
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  database: {
    provider: "sqlite",
    url: process.env.DATABASE_URL || "file:./db.sqlite",
  },
  emailAndPassword: {
    enabled: true,
    // Add email verification
    requireEmailVerification: true,
  },
  // Add social providers
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  // Add sessions configuration
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
});
```

### 5. Add More shadcn/ui Components

Install additional components as needed:

```bash
# Examples:
npx shadcn@latest add form
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add avatar
npx shadcn@latest add toast
```

## 🎨 Customization Tips

### Change Theme Colors

Edit `src/app/globals.css` to customize the color scheme:

```css
@theme {
  --color-primary: #3b82f6; /* Change primary color */
  --color-secondary: #8b5cf6; /* Change secondary color */
}
```

### Add Dark Mode Toggle

Install the theme toggle component:

```bash
npx shadcn@latest add dropdown-menu
```

Then create a theme switcher component.

### Customize Forms

The auth forms are in `src/components/auth/`. You can:
- Add more fields
- Change validation rules
- Modify styling
- Add social login buttons

## 📚 Resources

- [Better Auth Docs](https://www.better-auth.com)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com)

## 🔧 Troubleshooting

### Database Issues

If you encounter database errors:
1. Delete `db.sqlite` file
2. Restart the dev server
3. Better Auth will recreate the database

### Build Errors

If you get TypeScript errors:
```bash
npm run build
```

This will show any type errors that need fixing.

### Port Already in Use

If port 3000 is busy:
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

## 🎉 You're All Set!

Your authentication system is ready to use. Start building your application with secure user authentication!

### Current Status
- ✅ Development server running at `http://localhost:3000`
- ✅ All pages accessible and working
- ✅ Auth forms styled and functional
- ✅ Ready for user registration and login

### What to Build Next
- Add protected routes
- Create user dashboard
- Add password reset functionality
- Implement email verification
- Add social login providers
- Create admin panel
