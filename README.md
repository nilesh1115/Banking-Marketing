# Credbot

A full-stack banking platform delivering seamless digital financial services through an intuitive, performance-optimized interface.

## Overview

Credbot reimagines the digital banking experience by combining modern web technologies with user-centric design principles. Built to handle real-world banking workflows, the platform offers comprehensive financial services while maintaining exceptional performance and accessibility standards.

## Technical Highlights

### Frontend Architecture
- **Component-Based Design:** Modular React components ensuring code reusability and maintainability
- **Server-Side Rendering:** Leveraged Next.js App Router for optimal SEO and initial page load performance
- **State Management:** Implemented efficient client-side state handling for dynamic UI elements
- **Responsive Design System:** Mobile-first approach with breakpoint-specific optimizations

### Key Implementations

**Dynamic Content Management**
- Built an auto-rotating carousel system with smooth transitions and manual controls
- Implemented lazy loading strategies for image assets to improve Core Web Vitals
- Created reusable icon components with SVG optimization

**Interactive User Interface**
- Developed a real-time chatbot integration with floating action button pattern
- Designed quick-access navigation system reducing user journey friction
- Implemented hover states and micro-interactions for enhanced user engagement

**Performance Optimization**
- Utilized Next.js image optimization for faster load times
- Applied CSS-in-JS patterns with Tailwind for minimal bundle size
- Implemented code splitting for improved Time to Interactive (TTI)

**Accessibility & UX**
- Ensured keyboard navigation support across all interactive elements
- Maintained WCAG color contrast ratios for text readability
- Added semantic HTML structure for screen reader compatibility

## Tech Stack

- **Framework:** Next.js 15.5.2 (App Router, Server Components)
- **UI Library:** React 19.1.0 (Hooks, Context API)
- **Styling:** Tailwind CSS 4 (Utility-first, Custom Design System)
- **Code Quality:** ESLint with Next.js config for consistent code standards
- **Version Control:** Git for collaborative development workflow

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine (version 18 or higher recommended).

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build

Create a production build:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm start
```

## Project Structure

```
credbot/
├── app/                    # Next.js app directory
│   ├── layout.js          # Root layout component
│   ├── page.js            # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Chatbot.jsx       # Chat interface
│   ├── ChatbotButton.jsx # Chat trigger button
│   ├── Footer.jsx        # Footer section
│   ├── Header.jsx        # Navigation header
│   ├── Hero.jsx          # Hero section with carousel
│   └── Services.jsx      # Services showcase
├── public/               # Static assets
│   └── assets/          # Images and icons
└── package.json         # Project dependencies
```

## Core Features & Implementation

### Hero Section
Engineered a multi-layered hero component featuring:
- Custom carousel logic with interval-based auto-rotation and manual navigation
- Gradient overlays and backdrop filters for visual depth
- Search interface with voice input capability
- Grid-based quick access system with icon components
- Responsive layout adapting to viewport dimensions

### Services Showcase
Developed a scalable service catalog system:
- Card-based layout with CSS Grid for responsive behavior
- Hover animations using CSS transforms and transitions
- Tag system for feature categorization
- Dynamic routing preparation for service detail pages

### Chatbot Integration
Implemented customer support interface:
- Floating action button with z-index management
- Modal/overlay pattern for chat interface
- Event-driven architecture for message handling

### Navigation & Layout
Structured application shell with:
- Persistent header component across routes
- Footer with multi-column responsive layout
- Consistent spacing and typography system

## Development Practices

### Code Organization
- Separation of concerns with dedicated component directory structure
- Reusable icon components to maintain consistency
- Configuration files for build optimization and linting rules

### Styling Approach
- Utility-first CSS methodology with Tailwind
- Custom color palette implementation (`#000049` primary brand color)
- Responsive breakpoints for mobile, tablet, and desktop viewports

### Asset Management
- Organized public directory structure for static assets
- Image optimization pipeline for web performance
- SVG icons for scalability and performance

### Scalability Considerations
- Component architecture designed for feature expansion
- Modular service data structure for easy content updates
- Prepared routing structure for multi-page navigation

## Skills Demonstrated

- **Frontend Development:** React component architecture, hooks (useState, useEffect), event handling
- **Next.js Expertise:** App Router, server components, file-based routing, optimization features
- **CSS/Styling:** Tailwind CSS, responsive design, CSS Grid/Flexbox, animations and transitions
- **JavaScript:** ES6+ features, async operations, DOM manipulation, event-driven programming
- **UI/UX Implementation:** Component composition, user interaction patterns, accessibility considerations
- **Performance:** Image optimization, code splitting, lazy loading strategies
- **Version Control:** Git workflow, commit management, collaborative development
- **Problem Solving:** Complex layout challenges, cross-browser compatibility, responsive behavior

## Browser Compatibility

Tested and optimized for modern browsers:
- Chrome/Edge (Chromium-based)
- Firefox
- Safari (macOS/iOS)

## Future Enhancements

- Backend API integration for dynamic data
- User authentication and authorization
- Real-time chat functionality with WebSocket
- Advanced analytics and tracking
- Progressive Web App (PWA) capabilities
- Internationalization (i18n) support
