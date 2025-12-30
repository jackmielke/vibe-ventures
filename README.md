# VIBE VENTURES

## BUILD DREAMS THAT CATCH FIRE ⚡

Bringing together the most ambitious builders, creators, and dreamers in stunning locations around the world. We curate transformative experiences where brilliant minds connect in inspiring environments to build, learn, and grow.

---

## WHAT IS VIBE VENTURES?

Vibe Ventures is a collective of creative residencies that brings together builders, creators, and dreamers at the intersections of **AI**, **crypto**, **community building**, and **frontier vibes**. 

We organize month-long residencies in stunning locations around the world where ambitious people come together to:
- Build at the speed of intuition
- Create transformative projects in community
- Connect with like-minded founders, engineers, designers, and creators
- Co-create community operating systems
- Ship products that matter

### Key Residencies

- **Patagonia** - San Martín de los Andes, Argentina
- **San Francisco** - Urban innovation hub
- **Thailand** - Tropical island living lab
- **Edge Esmeralda** - Partnering with a society incubator building a brighter future

---

## FEATURES

### Core Functionality

- **Residency Applications** - Streamlined application process with AI-powered chat assistance
- **Portfolio Showcase** - Community projects gallery and portfolio management
- **Events Calendar** - Event management and registration system
- **Photo Gallery** - Curated photo collections from residencies
- **E-commerce Store** - Shopify integration for merchandise and products
- **Blog System** - Content management and blog posts
- **Admin Dashboard** - Comprehensive admin tools for managing residencies, applications, and content
- **Authentication & Roles** - Secure user authentication with role-based access control
- **Payment Processing** - Stripe integration for checkout and payments
- **PWA Support** - Progressive Web App with offline capabilities

### User Experience

- **Neo-Brutalist Design** - Bold, high-contrast UI with strong typography
- **Smooth Animations** - Framer Motion powered transitions and effects
- **Dark Mode** - Full theme support with system preference detection
- **Responsive Design** - Mobile-first approach with seamless desktop experience
- **Accessibility** - Built with Radix UI primitives for accessibility compliance

---

## TECH STACK

### Frontend

- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development with strict mode
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component library built on Radix UI
- **Framer Motion** - Production-ready motion library for animations
- **React Router** - Declarative routing for React
- **TanStack Query** - Powerful data synchronization for React
- **Zustand** - Lightweight state management
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation

### Backend & Infrastructure

- **Supabase** - PostgreSQL database, authentication, storage, and edge functions
- **Stripe** - Payment processing and checkout
- **Shopify Storefront API** - E-commerce product catalog and cart management

### UI/UX Libraries

- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Beautiful icon library
- **date-fns** - Modern date utility library
- **Canvas Confetti** - Celebration effects
- **Lenis** - Smooth scrolling library
- **GSAP** - Animation library for complex sequences

### Development Tools

- **ESLint** - Code linting and quality
- **TypeScript ESLint** - TypeScript-specific linting rules
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing
- **vite-plugin-pwa** - Progressive Web App support

---

## PROJECT STRUCTURE

```
vibe-ventures/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # shadcn/ui components (buttons, cards, etc.)
│   │   ├── app/             # App-specific components
│   │   └── store/           # Store/e-commerce components
│   ├── pages/               # Route pages (one per route)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions and helpers
│   ├── integrations/        # Third-party integrations
│   │   └── supabase/       # Supabase client & TypeScript types
│   ├── stores/              # Zustand state stores
│   ├── data/                # Static data files
│   └── assets/              # Images and static assets
│
├── supabase/
│   ├── migrations/          # Database migration files
│   ├── functions/           # Edge functions (Deno)
│   │   ├── assign-admin-role/
│   │   ├── application-chat/
│   │   ├── create-checkout/
│   │   ├── event-meta/
│   │   ├── fetch-url-metadata/
│   │   ├── webhook/
│   │   └── api-*            # API endpoints
│   └── config.toml          # Supabase configuration
│
├── public/                  # Static public assets
│   ├── images/             # Image assets
│   └── lovable-uploads/    # Uploaded media
│
├── package.json            # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

---

## GETTING STARTED

### Prerequisites

- **Node.js** 18+ (or use [nvm](https://github.com/nvm-sh/nvm) for version management)
- **npm** or **bun** package manager
- **Git** for version control

### Installation

1. **Clone the repository**

```bash
git clone <YOUR_GIT_URL>
cd vibe-ventures
```

2. **Install dependencies**

```bash
npm install
# or
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory (see [Environment Setup](#environment-setup) below).

4. **Start the development server**

```bash
npm run dev
# or
bun dev
```

The app will be available at `http://localhost:8080`

### Local Supabase Setup (Optional)

For local development with Supabase:

1. **Install Supabase CLI**

```bash
npm install -g supabase
```

2. **Start local Supabase**

```bash
supabase start
```

3. **Run migrations**

```bash
supabase db reset
```

4. **Update environment variables** to point to local Supabase URLs

---

## ENVIRONMENT SETUP

### Required Environment Variables

Create a `.env.local` file with the following variables:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe (for payments)
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Shopify (for store)
VITE_SHOPIFY_STORE_DOMAIN=your_shopify_store_domain
VITE_SHOPIFY_STOREFRONT_TOKEN=your_shopify_storefront_token
```

### Supabase Edge Functions

Edge functions require additional environment variables set in Supabase dashboard:

- `STRIPE_SECRET_KEY` - Stripe secret key for server-side operations
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key for admin operations

### Getting API Keys

1. **Supabase**: Create a project at [supabase.com](https://supabase.com) and get your URL and keys from Project Settings > API
2. **Stripe**: Create an account at [stripe.com](https://stripe.com) and get keys from Developers > API keys
3. **Shopify**: Create a storefront access token in your Shopify admin under Apps > Manage private apps

---

## DEVELOPMENT

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build for development (with source maps)
npm run build:dev

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Structure Conventions

- **Components**: Use PascalCase for component files (`Button.tsx`, `UserProfile.tsx`)
- **Hooks**: Prefix with `use` (`useUserRole.ts`, `useMobile.tsx`)
- **Utilities**: Use camelCase for utility files (`utils.ts`, `calendarUtils.ts`)
- **Pages**: One page component per route, named after the route (`VibeVentures.tsx`, `Events.tsx`)

### Component Patterns

- **Functional Components**: Use function declarations with TypeScript
- **Props**: Define interfaces for component props
- **State**: Use React hooks (`useState`, `useEffect`, `useQuery`)
- **Styling**: Tailwind CSS classes with CSS variables for theming
- **Animations**: Framer Motion for page transitions and component animations

### Styling Approach

- **Tailwind CSS**: Utility-first classes for styling
- **CSS Variables**: Theme colors and design tokens defined in `index.css`
- **Component Variants**: Use `class-variance-authority` for component variants
- **Responsive Design**: Mobile-first breakpoints (`sm:`, `md:`, `lg:`, `xl:`)

### State Management

- **Server State**: TanStack Query for data fetching and caching
- **Client State**: Zustand for global client state (cart, UI state)
- **Form State**: React Hook Form for form management
- **URL State**: React Router for navigation and route state

---

## DEPLOYMENT

### Build Process

1. **Build the application**

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

2. **Preview the build locally**

```bash
npm run preview
```

### Environment Configuration

Ensure all environment variables are set in your deployment platform:

- **Vercel**: Add variables in Project Settings > Environment Variables
- **Netlify**: Add variables in Site Settings > Environment Variables
- **Other platforms**: Follow platform-specific documentation

### Supabase Edge Functions Deployment

Deploy edge functions using the Supabase CLI:

```bash
# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Deploy all functions
supabase functions deploy

# Or deploy a specific function
supabase functions deploy function-name
```

### PWA Considerations

The app is configured as a Progressive Web App with:

- **Service Worker**: Automatic caching and offline support
- **Manifest**: App metadata and icons
- **Install Prompt**: Users can install the app on their devices

Configure PWA settings in `vite.config.ts` under the `VitePWA` plugin configuration.

---

## ARCHITECTURE HIGHLIGHTS

### Component Architecture

- **Atomic Design**: Components organized by complexity (atoms → molecules → organisms)
- **Composition**: Small, reusable components composed into larger features
- **Separation of Concerns**: UI components separate from business logic
- **Type Safety**: Full TypeScript coverage with strict mode enabled

### Data Flow

```
User Action → Component → Hook/Query → Supabase Client → Database
                ↓
         React Query Cache
                ↓
         Component Re-render
```

- **Data Fetching**: TanStack Query handles all server state
- **Caching**: Automatic caching and background refetching
- **Optimistic Updates**: Immediate UI updates with rollback on error
- **Error Handling**: Centralized error handling with toast notifications

### Authentication Flow

1. User signs up/logs in via Supabase Auth
2. Session stored in localStorage
3. Protected routes check authentication status
4. Role-based access control via Supabase RLS policies
5. Admin roles assigned via edge function

### Payment Flow

1. User adds items to cart (Zustand store)
2. Checkout page collects user information
3. Stripe checkout session created via edge function
4. User redirected to Stripe checkout
5. Webhook handler processes payment completion
6. Order record created in database

### Edge Functions Usage

Edge functions handle server-side operations:

- **`create-checkout`**: Creates Stripe checkout sessions
- **`webhook`**: Processes Stripe webhook events
- **`application-chat`**: AI-powered chat for residency applications
- **`assign-admin-role`**: Admin role management
- **`event-meta`**: Dynamic meta tags for events
- **`fetch-url-metadata`**: URL metadata extraction
- **`api-*`**: RESTful API endpoints

---

## KEY INTEGRATIONS

### Supabase

- **Database**: PostgreSQL with Row Level Security (RLS)
- **Authentication**: Email/password and OAuth providers
- **Storage**: File uploads and media management
- **Edge Functions**: Serverless Deno functions
- **Realtime**: Real-time subscriptions (if needed)

### Stripe

- **Checkout**: Hosted checkout pages
- **Webhooks**: Payment event processing
- **Customer Management**: Email-based customer creation

### Shopify

- **Storefront API**: Product catalog and cart management
- **GraphQL**: Product queries and mutations
- **Checkout**: Redirect to Shopify checkout

### Telegram

- **Community Links**: Direct links to Telegram community
- **Social Integration**: Community engagement

---

## CONTRIBUTING

We welcome contributions from the community! Here's how you can help:

### Code Style

- Follow existing code patterns and conventions
- Use TypeScript for all new code
- Write self-documenting code with clear variable names
- Add comments for complex logic

### Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Community Guidelines

- Be respectful and inclusive
- Focus on constructive feedback
- Celebrate diverse perspectives
- Build things that matter

---

## RESOURCES

- **Website**: [vibecoderesidency.com](https://vibecoderesidency.com)
- **Telegram**: [Join our community](https://t.me/+1nl8VxnwNONkOGIx)
- **Twitter**: [@VibeResidency](https://x.com/VibeResidency)
- **Lovable Project**: [Edit in Lovable](https://lovable.dev/projects/9eff9206-8680-4eed-81bf-c182a702f7d6)

---

## LICENSE

This project is private and proprietary. All rights reserved.

---

**Built with ⚡ + ♥︎ by the Vibe Ventures community**
