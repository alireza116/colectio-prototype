# Colectio - Academic Publishing Platform

A modern, clean web application for academic publishing built with Next.js and shadcn/ui.

## Features

- **Consistent Navigation**: Global navbar across all pages for seamless navigation
- **Journal Creation**: Clean interface for creating new academic journals
- **Journal Management Dashboard**: Comprehensive dashboard for managing journals with:
  - Overview statistics (submissions, publications, reviewers, citations)
  - Submitted papers management with status tracking
  - Published papers archive
  - Reviewer assignment and management
  - Journal settings and configuration
- **Interactive Peer Review System**: Advanced review interface featuring:
  - HTML-rendered manuscript display (not PDF)
  - Text selection and inline commenting
  - Categorized comments (methodology, clarity, accuracy, suggestions)
  - Comment highlighting on hover
  - Decision forms with quality ratings
  - General and specific feedback sections
- **Browse Journals**: Explore available journals across different fields
- **Metadata Management**: Configure journal details including:
  - Journal name and field of study
  - Peer review workflow (single-blind, double-blind, open, triple-blind, post-publication)
  - Publication frequency
  - ISSN and language settings
- **Modern UI**: Built with shadcn/ui components for a clean, professional look
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Navigation

- **Home**: [http://localhost:3000](http://localhost:3000)
- **Create Journal**: [http://localhost:3000/journal/new](http://localhost:3000/journal/new)
- **Browse Journals**: [http://localhost:3000/journals](http://localhost:3000/journals)

### Creating and Managing a Journal

1. Navigate to the **Create Journal** page
2. Fill in the journal details (name, field, peer review workflow, etc.)
3. Click **Create Journal** to submit the form
4. You'll be automatically redirected to the **Journal Dashboard** where you can:
   - View statistics (submissions, publications, reviewers, citations)
   - Manage submitted papers and assign reviewers
   - View published papers
   - Manage your reviewer panel
   - Configure journal settings

### Peer Review Workflow

1. From the **Journal Dashboard**, navigate to the Submissions tab
2. Click **Review Paper** on any submitted manuscript
3. The peer review interface opens with:
   - **Left Panel**: HTML-rendered manuscript (scrollable)
   - **Right Panel**: Review forms and comments
4. **Adding Inline Comments**:
   - Select any text in the manuscript
   - A comment form appears automatically
   - Choose a category (Methodology, Clarity, Accuracy, Suggestion, General)
   - Write your comment and click "Add Comment"
5. **Comment Management**:
   - All comments appear in a list below the general comments
   - Hover over any comment to highlight the corresponding text in the paper
   - Delete comments by clicking the × button
6. Complete the review decision form (recommendation, ratings)
7. Add general comments in the text area
8. Click **Submit Review** to finalize

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Language**: TypeScript

## Project Structure

```
colectio/
├── app/
│   ├── journal/
│   │   ├── [id]/
│   │   │   └── page.tsx    # Journal dashboard/management
│   │   └── new/
│   │       └── page.tsx    # Journal creation page
│   ├── journals/
│   │   └── page.tsx        # Browse journals page
│   ├── review/
│   │   └── [id]/
│   │       └── page.tsx    # Peer review interface
│   ├── page.tsx            # Home page
│   └── layout.tsx          # Root layout (includes navbar)
├── components/
│   ├── navbar.tsx          # Global navigation component
│   └── ui/                 # shadcn/ui components
└── lib/
    └── utils.ts            # Utility functions
```

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## License

MIT
