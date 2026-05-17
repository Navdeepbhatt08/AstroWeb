# Cosmic Connect - Premium Astrology Consultation Platform

A modern, production-ready astrology consultation platform built with React.js, featuring a beautiful cosmic-themed UI, real-time chat/calling interfaces, and comprehensive user/astrologer dashboards.

## 🌟 Features

### For Users
- **Authentication System**: Login, Register, Google Auth, OTP login, Forgot password
- **Astrologer Discovery**: Browse and filter astrologers by expertise, language, and price
- **Live Consultations**: Real-time voice and video calling with astrologers
- **Chat System**: Real-time messaging with typing indicators and read receipts
- **Horoscope Module**: Daily, weekly, and monthly horoscopes for all zodiac signs
- **Wallet System**: Recharge wallet, view transactions, secure payments
- **User Dashboard**: Track bookings, favorites, call history, and wallet balance

### For Astrologers
- **Profile Management**: Create and update astrologer profiles
- **Online/Offline Toggle**: Control availability status
- **Earnings Dashboard**: Track earnings, call history, and analytics
- **Price Management**: Set per-minute consultation rates
- **Availability Schedule**: Define working hours

### For Admins
- **User Management**: View, verify, and manage users
- **Astrologer Management**: Approve/reject astrologer applications
- **Revenue Analytics**: Track platform revenue and growth
- **Activity Monitoring**: View all calls, chats, and transactions

## 🚀 Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Router DOM** - Client-side routing

### Backend (Future Integration)
- **Node.js + Express** - Backend framework
- **MongoDB** - Database
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **Twilio** - Voice/SMS API
- **Razorpay/Stripe** - Payment integration

## 📁 Project Structure

```
cosmic-connect/
├── public/
│   └── cosmic-icon.svg
├── src/
│   ├── components/
│   │   ├── astrologer/
│   │   │   └── AstrologerCard.jsx
│   │   ├── call/
│   │   │   └── CallInterface.jsx
│   │   ├── chat/
│   │   │   └── ChatWindow.jsx
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── Toast.jsx
│   │   ├── home/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ServiceCard.jsx
│   │   │   └── ReviewCard.jsx
│   │   ├── horoscope/
│   │   │   └── HoroscopeCard.jsx
│   │   └── layout/
│   │       ├── Navbar.jsx
│   │       └── Footer.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── WalletContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── Admin.jsx
│   │   ├── AstrologerDetail.jsx
│   │   ├── AstrologerPanel.jsx
│   │   ├── Astrologers.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── Home.jsx
│   │   ├── Horoscope.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Wallet.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── utils/
│   │   ├── cn.js
│   │   └── helpers.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🛠️ Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cosmic-connect.git
cd cosmic-connect
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 🎨 UI Features

- **Cosmic Theme**: Dark purple/blue gradient backgrounds with glassmorphism effects
- **Responsive Design**: Mobile-first approach, works on all devices
- **Smooth Animations**: Framer Motion animations throughout
- **Premium Components**: Reusable, styled components with consistent design
- **Loading States**: Beautiful loading spinners and skeletons
- **Toast Notifications**: User-friendly feedback system

## 🔐 Authentication Flow

The platform supports multiple authentication methods:

1. **Email/Password Login**: Traditional login with email and password
2. **Google Authentication**: One-click Google sign-in (ready for integration)
3. **OTP Login**: Phone number-based OTP verification (ready for integration)
4. **Forgot Password**: Email-based password reset

## 💳 Payment Integration (Ready for Backend)

The wallet system is designed to integrate with:
- **Razorpay**: Popular Indian payment gateway
- **Stripe**: International payment processor
- **UPI**: Unified Payments Interface
- **Netbanking**: Direct bank transfers

## 📞 Real-time Features (Ready for Backend)

- **Voice Calling**: Twilio Voice API or Agora RTC SDK integration
- **Video Calling**: WebRTC-based video communication
- **Chat**: Socket.io-powered real-time messaging
- **SMS Notifications**: Twilio SMS for OTPs and alerts

## 🌙 Horoscope Module

- **12 Zodiac Signs**: Complete coverage with daily horoscopes
- **Lucky Elements**: Lucky numbers, colors, and elements
- **Weekly/Monthly**: Extended forecasts
- **Compatibility**: Zodiac compatibility checker (UI ready)

## 📊 Dashboard Features

### User Dashboard
- Wallet balance and recharge
- Booking history
- Favorite astrologers
- Call and chat history
- Transaction records

### Astrologer Panel
- Profile management
- Online/offline toggle
- Earnings tracking
- Call history
- Price and availability settings

### Admin Dashboard
- User management
- Astrologer verification
- Revenue analytics
- Platform statistics
- Activity monitoring

## 🔧 Environment Variables

Create a `.env` file based on `.env.example`:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/cosmic-connect

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d

# Twilio
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=your-twilio-phone

# Razorpay
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret

# Stripe
STRIPE_PUBLIC_KEY=your-stripe-public-key
STRIPE_SECRET_KEY=your-stripe-secret-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Firebase (Optional)
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-firebase-auth-domain
FIREBASE_PROJECT_ID=your-firebase-project-id
```

## 🚀 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy

### Backend (Render/Railway/AWS)

1. Set up Node.js + Express backend
2. Configure environment variables
3. Deploy to preferred platform
4. Connect frontend to backend API

## 📝 API Integration Guide

### Current State
This is a **static frontend** with mock data. All features are UI-ready and can be connected to a backend API.

### Backend Setup (Future)

1. **Create Express server** with the following routes:
   - `/api/auth` - Authentication endpoints
   - `/api/users` - User management
   - `/api/astrologers` - Astrologer CRUD
   - `/api/calls` - Call management
   - `/api/chats` - Chat messages
   - `/api/payments` - Payment processing
   - `/api/horoscope` - Horoscope data
   - `/api/wallet` - Wallet operations

2. **Set up MongoDB schemas** for:
   - Users
   - Astrologers
   - Calls
   - Chats
   - Wallet Transactions
   - Payments
   - Reviews
   - Bookings

3. **Implement Socket.io** for real-time features:
   - Chat messages
   - Call signaling
   - Online status
   - Typing indicators

4. **Integrate Twilio** for:
   - Voice calls
   - SMS notifications
   - OTP verification

5. **Set up payment gateways**:
   - Razorpay for Indian users
   - Stripe for international users

## 🎯 Key Components

### Reusable Components
- **Button**: Multiple variants (primary, secondary, outline, ghost, danger)
- **Card**: Glassmorphism effect with hover animations
- **Input**: Form input with error handling
- **LoadingSpinner**: Beautiful loading animation
- **Toast**: Notification system

### Page Components
- **HeroSection**: Animated hero with floating zodiac signs
- **AstrologerCard**: Astrologer profile card with actions
- **ChatWindow**: Real-time chat interface
- **CallInterface**: Video/voice call UI with controls
- **HoroscopeCard**: Zodiac sign card with daily horoscope

## 🎨 Design System

### Colors
- **Cosmic Dark**: `#0a0a1a` - Primary background
- **Cosmic Purple**: `#6b21a8` - Primary accent
- **Cosmic Blue**: `#1e40af` - Secondary accent
- **Cosmic Light**: `#a855f7` - Highlight
- **Cosmic Accent**: `#f472b6` - Accent color

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Effects
- **Glassmorphism**: `bg-white/10 backdrop-blur-lg border border-white/20`
- **Gradients**: `from-cosmic-purple to-cosmic-blue`
- **Animations**: Framer Motion for smooth transitions

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from AstroTalk, InstaAstro
- Icons by Lucide React
- Fonts by Google Fonts
- Animations by Framer Motion

## 📞 Support

For support, email support@cosmicconnect.com or open an issue in the repository.

---

Built with ❤️ for the cosmic community
#   A s t r o W e b  
 