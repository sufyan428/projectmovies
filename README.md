# Cinephile - Movie Lover Platform

A comprehensive movie platform built with Next.js, Tailwind CSS, and Supabase, featuring movie edits, reviews, debates, and community-driven content.

## 🎬 Features

- **Movie Edits**: Discover and share amazing movie edits from the community
- **Top Movies**: Weekly curated list of trending movies
- **Underrated Movies**: Hidden gems that deserve more recognition
- **Debate Arena**: Engage in real-time debates about movies
- **Reviews**: Read and submit honest movie reviews
- **Journeys**: Explore career timelines of actors, actresses, and directors
- **Blog**: Stay updated with the latest cinema news
- **User Submissions**: Community-driven content with admin moderation
- **AI Chatbot**: Placeholder for future AI-powered recommendations

## 🚀 Tech Stack

- **Frontend**: Next.js 10.8.2
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase
- **Language**: TypeScript
- **Icons**: React Icons

## 📋 Prerequisites

- Node.js 20.19.6 or higher
- npm or yarn
- Supabase account

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cinephile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your credentials
   - Create storage buckets: `images` and `videos`

4. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Add your Supabase credentials:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

5. **Set up the database**
   - Open Supabase SQL Editor
   - Run the contents of `supabase-schema.sql`
   - Run the contents of `supabase-sample-data.sql` (optional, for testing)

6. **Create an admin user**
   - Sign up through the app at `/auth`
   - In Supabase SQL Editor, run:
     ```sql
     UPDATE public.users SET is_admin = true WHERE email = 'your-email@example.com';
     ```

## 🏃 Running the Application

1. **Development mode**
   ```bash
   npm run dev
   ```

2. **Build for production**
   ```bash
   npm run build
   npm start
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
cinephile/
├── components/           # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── HeroCarousel.tsx
│   ├── VideoEditsBanner.tsx
│   ├── TopMoviesBanner.tsx
│   ├── NewsletterSection.tsx
│   └── AIChatbotPlaceholder.tsx
├── pages/               # Next.js pages
│   ├── index.tsx       # Homepage
│   ├── edits/          # Movie edits pages
│   ├── top-movies/     # Top movies pages
│   ├── underrated-movies/
│   ├── debates/        # Debate arena
│   ├── reviews/        # Reviews page
│   ├── journeys/       # Career journeys
│   ├── blog/           # Blog posts
│   ├── auth.tsx        # Authentication
│   ├── submit.tsx      # User submissions
│   └── admin/          # Admin dashboard
├── lib/                # Utilities and configurations
│   └── supabase.ts     # Supabase client
├── styles/             # Global styles
│   └── globals.css
├── supabase-schema.sql      # Database schema
├── supabase-sample-data.sql # Sample data
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🎨 Key Features Implementation

### Authentication
- Email/password authentication
- Social login (Google, GitHub)
- Protected routes
- Admin role management

### File Uploads
- Image uploads (JPEG, JPG, PNG, WebP - Max 10MB)
- Video uploads (MP4, WebM - Max 100MB)
- Validation and error handling
- Preview functionality

### Admin Moderation
- Content approval workflow
- Toggle publish status
- Delete content
- Manage debate comments visibility

### Pagination
- All list pages implement pagination
- 12 items per page
- Search functionality
- Responsive design

### Database Schema
- Comprehensive schema with RLS policies
- Proper indexing for performance
- Triggers for automatic user creation
- JSONB support for timeline data

## 🔒 Security Features

- Row Level Security (RLS) policies
- Admin-only content management
- File type validation
- File size limits
- SQL injection prevention

## 📱 Responsive Design

- Mobile-first approach
- Responsive navigation with side drawer
- Adaptive grid layouts
- Touch-friendly interactions

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables
3. Deploy automatically

### Other Platforms
Build the application:
```bash
npm run build
```

The `build` folder can be deployed to any hosting service that supports Next.js.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🐛 Known Issues & Future Enhancements

- [ ] Real-time notifications
- [ ] User profiles and following
- [ ] Advanced search filters
- [ ] Rating system
- [ ] Integration with AI Chatbot API
- [ ] Video streaming optimization
- [ ] Dark/Light mode toggle

## 💡 Tips

- Always test file uploads locally before deploying
- Keep your Supabase anon key secure
- Use the sample data to explore the platform features
- Check browser console for any errors during development

## 📞 Support

For issues and questions, please open an issue on the repository.

---

Built with ❤️ for movie lovers everywhere