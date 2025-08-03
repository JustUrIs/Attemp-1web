# TikTok Clone App

A modern, responsive TikTok clone built with React, featuring smooth animations and a pixel-perfect UI/UX that replicates the latest TikTok app design.

## Features

### 🏠 Home Screen
- **Vertical video feed** with smooth scrolling
- **Top navigation tabs**: LIVE, Explore, Shop, Following, Friends, For You
- **Interactive video actions**: Like, Comment, Share, Bookmark
- **User profiles** with follow functionality
- **Music attribution** and hashtags
- **Smooth animations** and transitions

### 🔍 Search/Discover Screen
- **Search functionality** with trending hashtags
- **Category filters**: Trending, Top, Users, Sounds, LIVE
- **Trending videos grid** with view counts
- **Discover section** with content recommendations

### ➕ Plus/Create Screen
- **Content creation options**: Record, Upload, Template, Music, Effects, Edit
- **Quick actions**: Draft, Saved, Favorites, History
- **Tips section** for better content creation
- **Modern upload interface**

### 📬 Inbox Screen
- **Notification categories**: All, Likes, Comments, Followers, Mentions
- **Real-time notifications** with read/unread states
- **Message threading** with user avatars
- **Quick reply functionality**

### 👤 Account/Profile Screen
- **User profile** with stats (Following, Followers, Likes)
- **Content tabs**: Videos, Liked, Private
- **Video grid** with view and like counts
- **Settings menu**: Edit profile, Privacy, Notifications, Help, About
- **Logout functionality**

## Tech Stack

- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations and transitions
- **React Icons** - Beautiful icon library
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with gradients and effects

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tiktok-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Key Features

### 🎨 Design System
- **Dark theme** matching TikTok's aesthetic
- **Gradient backgrounds** and modern UI elements
- **Responsive design** for all screen sizes
- **Smooth animations** using Framer Motion

### 📱 Mobile-First
- **Touch-friendly** interface
- **Gesture support** for video navigation
- **Optimized performance** for mobile devices
- **Native app feel** with smooth transitions

### ⚡ Performance
- **Lazy loading** for better performance
- **Optimized animations** for 60fps
- **Efficient state management**
- **Minimal bundle size**

## Project Structure

```
src/
├── components/
│   └── BottomNavigation.jsx    # Bottom navigation bar
├── screens/
│   ├── HomeScreen.jsx          # Main video feed
│   ├── SearchScreen.jsx        # Search and discover
│   ├── PlusScreen.jsx          # Content creation
│   ├── InboxScreen.jsx         # Notifications and messages
│   └── AccountScreen.jsx       # User profile and settings
├── App.jsx                     # Main app component
├── App.css                     # Global styles
├── main.jsx                    # App entry point
└── index.css                   # Base styles
```

## Customization

### Colors
The app uses TikTok's signature colors:
- **Primary**: `#ff0050` (Pink)
- **Secondary**: `#00f2ea` (Cyan)
- **Background**: `#000` (Black)
- **Text**: `#fff` (White)

### Animations
All animations are powered by Framer Motion:
- **Page transitions** with slide effects
- **Button interactions** with scale animations
- **Loading states** with smooth transitions
- **Hover effects** for better UX

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes only. TikTok is a registered trademark of ByteDance Ltd.

## Acknowledgments

- Inspired by TikTok's beautiful UI/UX design
- Built with modern web technologies
- Designed for the best user experience
