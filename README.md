# Crewmates

An Among Us-themed crew management app built with React and Supabase. Create, view, edit, and delete your crewmates as they embark on their space mission.

## Features

- **Summary page** — view all crewmates sorted by creation date, each with their color avatar and role
- **Create crewmate** — name your crewmate and assign a role, color, and speed
- **Detail page** — unique URL per crewmate with full stats display
- **Edit crewmate** — update any attribute with pre-filled current values
- **Delete crewmate** — remove a crewmate from the edit page
- **Persistent data** — all crewmates stored in Supabase

## Tech Stack

- React (Vite)
- React Router DOM
- Supabase (PostgreSQL)
- CSS (custom, space theme)

## Getting Started

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a Supabase project at [supabase.com](https://supabase.com) and run this SQL to create the table:
   ```sql
   create table "Crewmates" (
     id uuid default gen_random_uuid() primary key,
     name text not null,
     role text,
     color text,
     speed int2,
     created_at timestamptz default now()
   );
   ```

3. Disable RLS on the Crewmates table (Authentication → Policies → Disable RLS).

4. Create a `.env` file in the project root:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Start the dev server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   └── NavBar.jsx         # Top navigation
├── pages/
│   ├── SummaryPage.jsx    # All crewmates grid view
│   ├── CreatePage.jsx     # Create new crewmate form
│   ├── DetailPage.jsx     # Individual crewmate detail
│   └── EditPage.jsx       # Edit and delete crewmate
├── Supabase.js            # Supabase client initialization
├── App.jsx                # Routes configuration
├── App.css                # App styles
└── index.css              # Global styles
```

## Crewmate Attributes

| Attribute | Options |
|-----------|---------|
| Role | Engineer, Scientist, Guardian, Impostor |
| Color | Red, Blue, Green, Purple, Yellow, Orange, Pink |
| Speed | 1 – 10 |
