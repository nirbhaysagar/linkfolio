# Linkfolio

A modern portfolio and link management application built with Next.js, Prisma, and SQLite.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** SQLite with Prisma ORM
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.0 or higher
- npm, yarn, pnpm, or bun

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd linkfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
# For SQLite, the database is just a local file
DATABASE_URL="file:./dev.db"
```

**What this means:**
- `file:./dev.db` creates a SQLite database file called `dev.db` in your `prisma` directory
- No username, password, or external server needed!
- Perfect for development

### 4. Set Up the Database

Run these commands in order:

```bash
# Generate Prisma Client (creates TypeScript types)
npx prisma generate

# Create the database and tables
npx prisma db push

# (Optional) Open Prisma Studio to view your database
npx prisma studio
```

**What each command does:**
- `prisma generate` - Reads your schema and creates a TypeScript client in `src/generated/prisma`
- `prisma db push` - Creates the SQLite database file and all tables based on your schema
- `prisma studio` - Opens a visual database browser at http://localhost:5555

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your app.

## Project Structure

```
linkfolio/
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   └── dev.db                 # SQLite database file (generated)
├── src/
│   ├── app/                   # Next.js app router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── lib/                   # Utility functions
│   │   └── utils.ts           # Helper utilities
│   └── generated/
│       └── prisma/            # Generated Prisma Client (auto-generated)
├── public/                    # Static assets
├── components.json            # shadcn/ui configuration
├── .env                       # Environment variables (not committed)
└── package.json              # Dependencies and scripts
```

## Database Management

### View Your Database
```bash
npx prisma studio
```

### Update Database Schema
1. Edit `prisma/schema.prisma`
2. Run `npx prisma db push` to apply changes
3. Run `npx prisma generate` to update TypeScript types

### Reset Database (Delete all data)
```bash
npx prisma db push --force-reset
```

### Using Migrations (Recommended for Production)
```bash
# Create and apply a migration
npx prisma migrate dev --name your_migration_name

# Apply migrations in production
npx prisma migrate deploy
```

## Using Prisma in Your Code

Import and use the Prisma Client:

```typescript
import { PrismaClient } from '@/generated/prisma'

const prisma = new PrismaClient()

// Example: Fetch all users
const users = await prisma.user.findMany()

// Example: Create a new user
const newUser = await prisma.user.create({
  data: {
    name: 'John Doe',
    email: 'john@example.com'
  }
})
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Learn More

### Next.js Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

### Prisma Resources
- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)

### Deployment

#### Vercel (Recommended for Next.js)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your environment variables
4. Deploy!

**Note:** For production with SQLite on Vercel, consider switching to PostgreSQL or use Vercel Postgres, as SQLite files can't persist on serverless platforms.

## Troubleshooting

### "Environment variable not found: DATABASE_URL"
- Make sure you created a `.env` file in the root directory
- Verify it contains: `DATABASE_URL="file:./dev.db"`

### "Cannot find module '@/generated/prisma'"
- Run `npx prisma generate` to generate the Prisma Client

### Database changes not reflecting
- Run `npx prisma db push` to sync your schema
- Run `npx prisma generate` to update TypeScript types

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
