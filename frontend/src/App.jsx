import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, MapPin, Search, ArrowRight, Wallet, MessageSquare, PlusCircle, 
  User, CheckCircle, Smartphone, AlertTriangle, AlertCircle, Camera, Check, 
  Map, Calendar, Send, CreditCard, ChevronRight, X, Clock, HelpCircle, 
  Sliders, Award, Trash, Play, RefreshCw, BarChart2, TrendingUp, Users, 
  Activity, Star, Compass, Info, Lock, Heart, QrCode, Share2
} from 'lucide-react';

// Translation Dictionary for Safe Hyperlocal P2P marketplace
const TRANSLATIONS = {
  en: {
    explore: "Explore",
    chat: "Chat",
    listItem: "List Item",
    lending: "Lending",
    profile: "Profile",
    operatorPanel: "Admin Panel",
    searchPlaceholder: "Search camera gear, scooters, VR...",
    safeEscrowShield: "Safe Escrow Shield Active",
    escrowDesc: "Funds locked in app escrow wallet. Released to lender only after safe product returns.",
    proximitySlider: "Search proximity slider",
    radiusText: "Radius: {r} km",
    kmAway: "km away",
    categoriesLabel: "Product Categories",
    listingsLabel: "Hyperlocal Active Listings",
    rentSmarter: "Rent smarter. Own less.",
    welcomeTitle: "Rent Anything Nearby",
    welcomeDesc: "The trust-first peer-to-peer rental network. Verified IDs, continuous timestamp verification, and escrow deposit shields.",
    chooseRole: "Choose Marketplace Role",
    getStarted: "Get Started",
    signInToAccount: "Sign In to Account",
    createAccount: "Create Account",
    fullName: "Full Name",
    emailAddr: "Email Address",
    phoneNo: "Phone Number",
    password: "Password",
    confirmPassword: "Confirm Password",
    alreadyRegistered: "Already registered?",
    loginHere: "Login Here",
    welcomeBack: "Welcome Back",
    signInDesc: "Sign in to list items or book rentals safely.",
    signIn: "Sign In",
    orLoginWith: "Or login with",
    googleMock: "Google Mock",
    adminConsole: "Admin Panel",
    newToCommunity: "New to our community?",
    registerHere: "Register Here",
    enterOtp: "Enter OTP Code",
    otpSent: "We have sent a verification code to {phone}",
    verifyCode: "Verify Code",
    resendOtp: "Resend OTP",
    sandboxBypass: "Sandbox Testing Bypass: Enter any 6 digits and press verify.",
    emergencySos: "SOS Emergency",
    verifiedBadge: "VERIFIED",
    governmentKyc: "Government ID (KYC Hub)",
    kycSubmitDesc: "To establish neighborhood safety, all lenders must verify a government ID before listing.",
    submitKycNow: "Submit KYC Now",
    kycVerifyStatus: "Approved",
    walletBalance: "Available Earnings Balance",
    withdraw: "Withdraw",
    trustRating: "Trust Index Rating",
    verifiedBadgeDesc: "Verified User Badge Active",
    idVaultDesc: "Your KYC front/back scans and selfie match coordinates are verified. You can list items and book active rentals.",
    documentType: "Choose Document Type",
    documentNumber: "Document ID Number",
    snapFront: "Snap Front ID",
    snapSelfie: "Snap Selfie",
    submitId: "Submit ID Vault",
    logout: "Logout Account",
    operatorConsole: "Operator Console",
    disputesQueue: "Deposit Disputes Queue",
    auditStream: "Audit Logs Stream",
    platformCommission: "Platform Comm. (5%)",
    escrowVolume: "Escrow Hold volume",
    refundCustomer: "Refund Customer",
    payoutRenter: "Payout Renter",
    rentPerDay: "₹{p}/day",
    escrowDeposit: "₹{d}",
    depositProtection: "Deposit protection",
    detailsBack: "Back to Marketplace",
    trustScoreText: "Lender Trust: {s} Excellent",
    aiVerificationText: "Product Condition Scan Result (AI Analysed)",
    conditionScoreText: "AI Verification score: {s}% Perfect",
    escrowDepositReq: "Escrow deposit required",
    p2pEscrowGuarantee: "P2P Booking Escrow Guarantee",
    p2pEscrowDesc: "Your money will remain in a secure sandbox ledger and will not be transferred to the product owner until returns are cleanly completed.",
    bookRentalProximity: "Book Rental Proximity",
    checkoutEscrow: "Secure Escrow Checkout",
    checkoutSub: "Renting from Arjun Kumar (Besant Nagar)",
    durationDays: "Rental duration (days):",
    totalRentalCost: "Total Rental Cost:",
    escrowSecurityDep: "Escrow Security Deposit:",
    totalEscrowHold: "Total Escrow Hold:",
    digitalAgreement: "Digital Handover Sign-off Agreement",
    signaturePlaceholder: "Type your full name to sign digitally",
    lockFundsEscrow: "Lock Funds in Escrow Wallet",
    handoverOtpCheck: "Pickup Handover OTP Check",
    handoverOtpDesc: "Enter the 6-digit OTP provided by the customer during physical pickup. This locks GPS coordinates and completes handover agreements.",
    returnOtpCheck: "Return Handover Verification",
    returnOtpDesc: "To complete the rental, enter the Return OTP. If damages are detected, toggle the damage flag to lock deposits in escrow.",
    damageCheckLabel: "Flag damages / missing items",
    completeReturn: "Complete Return",
    holdEscrowLabel: "Hold Escrow: ₹{t}",
    bookingIdLabel: "Booking ID: {id}",
    nearbyMapLabel: "Nearby Map Integration",
    wishlistLabel: "My Wishlist & Favorites",
    savedAddressLabel: "Saved Addresses",
    addAddressLabel: "Add Address",
    notificationsLabel: "Notifications",
    walletLedgerLabel: "Escrow Wallet Ledger Logs",
    analyticsOverview: "Renter Analytics Overview",
    listedProducts: "My Listed Products",
    pendingBookings: "Pending Rental Requests",
    acceptBtn: "Accept",
    rejectBtn: "Reject",
    suspendBtn: "Suspend",
    activateBtn: "Activate",
    tamilLang: "தமிழ்",
    englishLang: "English",
  },
  ta: {
    explore: "ஆராய்க",
    chat: "அரட்டை",
    listItem: "பொருளைப் பட்டியலிடு",
    lending: "வாடகை நிர்வாகம்",
    profile: "சுயவிவரம்",
    operatorPanel: "நிர்வாகக் குழு",
    searchPlaceholder: "கேமரா, ஸ்கூட்டர்கள், விஆர் தேடவும்...",
    safeEscrowShield: "பாதுகாப்பான எஸ்க்ரோ கேடயம் செயலில் உள்ளது",
    escrowDesc: "பணம் எஸ்க்ரோ வாலட்டில் பாதுகாப்பாக வைக்கப்பட்டுள்ளது. தயாரிப்பு பாதுகாப்பாக திரும்பிய பின் மட்டுமே உரிமையாளருக்கு வழங்கப்படும்.",
    proximitySlider: "தேடல் தூர ஸ்லைடர்",
    radiusText: "தூரம்: {r} கி.மீ",
    kmAway: "கி.மீ தொலைவில்",
    categoriesLabel: "பொருள் வகைகள்",
    listingsLabel: "அருகிலுள்ள வாடகை பொருட்கள்",
    rentSmarter: "புத்திசாலித்தனமாக வாடகைக்கு எடுங்கள். குறைவாக வாங்குங்கள்.",
    welcomeTitle: "அருகிலுள்ள எதையும் வாடகைக்கு எடுங்கள்",
    welcomeDesc: "நம்பிக்கையான வாடகை நெட்வொர்க். சரிபார்க்கப்பட்ட அடையாள அட்டைகள் மற்றும் எஸ்க்ரோ வைப்புத்தொகை பாதுகாப்பு.",
    chooseRole: "பயனர் பாத்திரத்தைத் தேர்வுசெய்க",
    getStarted: "தொடங்குங்கள்",
    signInToAccount: "கணக்கில் உள்நுழைக",
    createAccount: "கணக்கை உருவாக்கு",
    joinRole: "வாடகை நெட்வொர்க்கில் {role} ஆக இணையுங்கள்",
    fullName: "முழு பெயர்",
    emailAddr: "மின்னஞ்சல் முகவரி",
    phoneNo: "தொலைபேசி எண்",
    password: "கடவுச்சொல்",
    confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்துக",
    alreadyRegistered: "ஏற்கனவே பதிவு செய்துள்ளீர்களா?",
    loginHere: "இங்கே பதிவு செய்க",
    welcomeBack: "மீண்டும் வருக",
    signInDesc: "பொருட்களைப் பட்டியலிட அல்லது வாடகைக்கு எடுக்க உள்நுழைவும்.",
    signIn: "உள்நுழைக",
    orLoginWith: "இவற்றுடன் உள்நுழைக",
    googleMock: "கூகிள் மாக்",
    adminConsole: "நிர்வாகக் குழு",
    newToCommunity: "நமது சமூகத்திற்கு புதியவரா?",
    registerHere: "இங்கே பதிவு செய்க",
    enterOtp: "OTP குறியீட்டை உள்ளிடவும்",
    otpSent: "நாங்கள் சரிபார்ப்பு குறியீட்டை அனுப்பியுள்ளோம்: {phone}",
    verifyCode: "குறியீட்டைச் சரிபார்",
    resendOtp: "மீண்டும் அனுப்பு",
    sandboxBypass: "சோதனை கடந்து செல்ல: ஏதேனும் 6 எண்களை உள்ளிட்டு சரிபார்க்கவும்.",
    emergencySos: "SOS அவசரநிலை",
    verifiedBadge: "சரிபார்க்கப்பட்டது",
    governmentKyc: "அரசு அடையாளச் சரிபார்ப்பு (KYC Hub)",
    kycSubmitDesc: "பாதுகாப்பை உறுதிப்படுத்த, பட்டியலிடுவதற்கு முன் அரசு அடையாள அட்டையைச் சமர்ப்பிக்க வேண்டும்.",
    submitKycNow: "KYC இப்போது சமர்ப்பி",
    kycVerifyStatus: "அங்கீகரிக்கப்பட்டது",
    walletBalance: "கிடைக்கக்கூடிய வருவாய் இருப்பு",
    withdraw: "திரும்பப் பெறு",
    trustRating: "நம்பிக்கை குறியீடு மதிப்பீடு",
    verifiedBadgeDesc: "சரிபார்க்கப்பட்ட பயனர் பேட்ஜ் செயலில் உள்ளது",
    idVaultDesc: "உங்கள் KYC மற்றும் செல்ஃபி சரிபார்க்கப்பட்டுள்ளது. நீங்கள் பொருட்களை பட்டியலிடலாம் மற்றும் வாடகைக்கு எடுக்கலாம்.",
    documentType: "ஆவண வகையைத் தேர்ந்தெடுக்கவும்",
    documentNumber: "ஆவண அடையாள எண்",
    snapFront: "முன்பகுதியை புகைப்படம் எடு",
    snapSelfie: "செல்ஃபி புகைப்படம் எடு",
    submitId: "அடையாளத்தை சமர்ப்பி",
    logout: "கணக்கிலிருந்து வெளியேறு",
    operatorConsole: "நிர்வாகக் கன்சோல்",
    disputesQueue: "வைப்புத்தொகை தகராறு வரிசை",
    auditStream: "தணிக்கை பதிவுகள் ஸ்ட்ரீம்",
    platformCommission: "தள கமிஷன் (5%)",
    escrowVolume: "எஸ்க்ரோ வைப்புத்தொகை அளவு",
    refundCustomer: "வாடிக்கையாளருக்கு திருப்பி அனுப்பு",
    payoutRenter: "உரிமையாளருக்கு செலுத்து",
    rentPerDay: "₹{p}/நாள்",
    escrowDeposit: "₹{d}",
    depositProtection: "வைப்புத்தொகை பாதுகாப்பு",
    detailsBack: "சந்தைக்குத் திரும்பு",
    trustScoreText: "நம்பிக்கை மதிப்பீடு: {s} அற்புதம்",
    aiVerificationText: "பொருள் நிலை ஸ்கேன் முடிவு (AI பகுப்பாய்வு)",
    conditionScoreText: "AI சரிபார்ப்பு மதிப்பெண்: {s}% சரியானது",
    escrowDepositReq: "தேவைப்படும் எஸ்க்ரோ வைப்புத்தொகை",
    p2pEscrowGuarantee: "எஸ்க்ரோ வாடகை உத்தரவாதம்",
    p2pEscrowDesc: "உங்கள் பணம் எஸ்க்ரோவில் பாதுகாப்பாக வைக்கப்படும், பொருள் திரும்பிய பிறகே உரிமையாளருக்கு மாற்றப்படும்.",
    bookRentalProximity: "வாடகை முன்பதிவு செய்க",
    checkoutEscrow: "பாதுகாப்பான எஸ்க்ரோ செக்அவுட்",
    checkoutSub: "அர்ஜுன் குமாரிடமிருந்து வாடகைக்கு எடுக்கப்படுகிறது (பெசண்ட் நகர்)",
    durationDays: "வாடகை காலம் (நாட்கள்):",
    totalRentalCost: "மொத்த வாடகை செலவு:",
    escrowSecurityDep: "எஸ்க்ரோ வைப்புத்தொகை பாதுகாப்பு:",
    totalEscrowHold: "மொத்த எஸ்க்ரோ பிடிப்பு:",
    digitalAgreement: "டிஜிட்டல் ஒப்பந்த கையெழுத்து",
    signaturePlaceholder: "டிஜிட்டல் கையெழுத்திட உங்கள் முழு பெயரை தட்டச்சு செய்க",
    lockFundsEscrow: "எஸ்க்ரோ வாலட்டில் நிதியைப் பூட்டு",
    handoverOtpCheck: "பொருள் ஒப்படைப்பு OTP சரிபார்ப்பு",
    handoverOtpDesc: "பொருளைப் பெறும்போது வாடிக்கையாளர் வழங்கும் 6-இலக்க OTP குறியீட்டை உள்ளிடவும். இது GPS இருப்பிடத்தைப் பூட்டி ஒப்படைப்பை நிறைவு செய்யும்.",
    returnOtpCheck: "பொருள் திரும்பப் பெறுதல் சரிபார்ப்பு",
    returnOtpDesc: "வாடகையை முடிக்க, ரிட்டர்ன் OTP ஐ உள்ளிடவும். சேதம் ஏதேனும் கண்டறியப்பட்டால், எஸ்க்ரோவை பூட்ட சேதக் குறியீட்டைத் தேர்வுசெய்யவும்.",
    damageCheckLabel: "சேதங்கள் / விடுபட்ட பொருட்களைக் குறிக்கவும்",
    completeReturn: "ரிட்டர்னை நிறைவு செய்",
    holdEscrowLabel: "எஸ்க்ரோ வைப்புத்தொகை: ₹{t}",
    bookingIdLabel: "முன்பதிவு ஐடி: {id}",
    nearbyMapLabel: "அருகிலுள்ள வரைபட ஒருங்கிணைப்பு",
    wishlistLabel: "எனது விருப்பப் பட்டியல் & பிடித்தவை",
    savedAddressLabel: "சேமிக்கப்பட்ட முகவரிகள்",
    addAddressLabel: "முகவரியைச் சேர்",
    notificationsLabel: "அறிவிப்புகள்",
    walletLedgerLabel: "வாலட் பரிவர்த்தனை பதிவுகள்",
    analyticsOverview: "வாடகை வருவாய் பகுப்பாய்வு",
    listedProducts: "எனது பட்டியலிடப்பட்ட பொருட்கள்",
    pendingBookings: "நிலுவையில் உள்ள வாடகை கோரிக்கைகள்",
    acceptBtn: "ஏற்றுக்கொள்",
    rejectBtn: "நிராகரி",
    suspendBtn: "நிறுத்திவை",
    activateBtn: "செயல்படுத்து",
    tamilLang: "தமிழ்",
    englishLang: "English",
  }
};

// Unified categories list from specs
const CATEGORIES = [
  { name: 'Electronics', icon: '💻', items: ['Laptops', 'Tablets', 'Monitors', 'Printers', 'Routers', 'VR headsets'] },
  { name: 'Gaming', icon: '🎮', items: ['PlayStation', 'Xbox', 'Gaming PCs', 'Controllers', 'VR kits'] },
  { name: 'Camera & Creator Gear', icon: '📸', items: ['DSLR cameras', 'GoPro', 'Drones', 'Tripods', 'Ring lights', 'Microphones'] },
  { name: 'Event & Party', icon: '🎉', items: ['Speakers', 'DJ systems', 'Projectors', 'Lights', 'Decorations'] },
  { name: 'Vehicles', icon: '🚲', items: ['Cycles', 'Bikes', 'Scooters', 'Electric scooters'] },
  { name: 'Student Essentials', icon: '🎓', items: ['Calculators', 'Lab coats', 'Drawing boards', 'Books', 'Engineering tools'] },
  { name: 'Home Appliances', icon: '🔌', items: ['Washing machines', 'AC units', 'Kitchen appliances'] },
  { name: 'Travel & Outdoor', icon: '🏕️', items: ['Tents', 'Camping kits', 'Trekking bags'] },
  { name: 'Fashion & Luxury', icon: '👔', items: ['Suits', 'Wedding wear', 'Watches', 'Jewelry'] },
  { name: 'Tools & Equipment', icon: '🛠️', items: ['Drill machines', 'Tool kits', 'Cleaning machines'] },
  { name: 'Fitness Equipment', icon: '🏋️', items: ['Dumbbells', 'Treadmills', 'Gym kits'] },
  { name: 'Musical Instruments', icon: '🎸', items: ['Guitars', 'Keyboards', 'Drum sets'] },
  { name: 'Office & Business', icon: '🏢', items: ['Office chairs', 'Meeting projectors'] },
  { name: 'Medical Equipment', icon: '🏥', items: ['Wheelchairs', 'Crutches', 'Oxygen concentrators'] },
  { name: 'Miscellaneous', icon: '📦', items: ['Admin-approved listings'] }
];

export default function App() {
  // Navigation & Workflow States
  const [currentTab, setCurrentTab] = useState('home'); // home, chat, add, renter, profile, admin
  const [currentUser, setCurrentUser] = useState(null); // Loaded on login/register
  const [token, setToken] = useState(null);
  
  // App view phases
  const [appPhase, setAppPhase] = useState('welcome'); // welcome, register, login, verification, app
  const [selectedRole, setSelectedRole] = useState('Both'); // Customer, Renter, Both
  
  // UI preferences
  const [radiusFilter, setRadiusFilter] = useState(5); // in km
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Handover state
  const [activeSOS, setActiveSOS] = useState(false);
  const [sosDetails, setSosDetails] = useState(null);

  // New High-Fidelity Security, Map, Translation, Wishlist & Payments states
  const [language, setLanguage] = useState('en'); // en, ta
  const [wishlist, setWishlist] = useState([]); // Array of product IDs
  const [savedAddresses, setSavedAddresses] = useState([
    { id: 'a1', label: 'Home', address: 'Palazzo Apartments, Adyar, Chennai', lat: 13.0067, lng: 80.2578 },
    { id: 'a2', label: 'Campus Hostels', address: 'IIT Madras, Guindy, Chennai', lat: 12.9915, lng: 80.2336 }
  ]);
  const [newAddressForm, setNewAddressForm] = useState({ label: '', address: '' });
  const [notifications, setNotifications] = useState([
    { id: 'n1', title: 'Aadhaar KYC Approved', body: 'AI face-match index check: 98%. Safety Verification badge active.', read: false, time: '10 min ago' },
    { id: 'n2', title: 'New Trust discount unlocked!', body: 'Your Trust Score is 920. You now get a 30% discount on all security deposits!', read: false, time: '1 hour ago' },
    { id: 'n3', title: 'Safe Escrow Guarantee Active', body: 'Rental deposits are locked securely. No direct card or UPI payments allowed outside chat.', read: true, time: 'Yesterday' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMap, setShowMap] = useState(false);
  
  // Stripe & Razorpay simulation
  const [selectedGateway, setSelectedGateway] = useState('Stripe'); // Stripe, Razorpay
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [stripeCard, setStripeCard] = useState({ cardNo: '', expiry: '', cvv: '', name: '' });
  const [razorpayUpi, setRazorpayUpi] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [show3dAuth, setShow3dAuth] = useState(false);
  const [authOtpCode, setAuthOtpCode] = useState('');
  const [escrowHoldCertificate, setEscrowHoldCertificate] = useState(null);

  // QR handover states
  const [showScanner, setShowScanner] = useState(false);
  const [scannerType, setScannerType] = useState('pickup'); // pickup, return
  const [activeHandoverBooking, setActiveHandoverBooking] = useState(null);

  // Modular profile sub-tabs and ledger records logs
  const [profileSubTab, setProfileSubTab] = useState('wallet'); // wallet, kyc, wishlist
  const [ledgerLogs, setLedgerLogs] = useState([
    { id: 'tx_1', type: 'Hold', ref: 'TXN-ESCROW-8392', amount: 5400, status: 'Held', time: 'May 20, 2026' },
    { id: 'tx_2', type: 'Refund', ref: 'TXN-ESCROW-2849', amount: 1500, status: 'Released', time: 'May 18, 2026' },
    { id: 'tx_3', type: 'Payout', ref: 'TXN-ESCROW-0381', amount: 1200, status: 'Released', time: 'May 15, 2026' },
    { id: 'tx_4', type: 'Withdrawal', ref: 'TXN-BANK-0291', amount: 2000, status: 'Withdrawn', time: 'May 12, 2026' }
  ]);
  
  // Wishlist toggle helper
  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
    const inWishlist = wishlist.includes(productId);
    triggerAlert(inWishlist ? 'Removed from Wishlist & Favorites' : 'Saved to Wishlist & Favorites!', 'success');
  };

  // Add Address helper
  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddressForm.label || !newAddressForm.address) return;
    const newAddr = {
      id: 'addr_' + Math.random().toString(36).substring(2, 9),
      label: newAddressForm.label,
      address: newAddressForm.address,
      lat: 13.0 + Math.random() * 0.05,
      lng: 80.2 + Math.random() * 0.05
    };
    setSavedAddresses(prev => [...prev, newAddr]);
    setNewAddressForm({ label: '', address: '' });
    triggerAlert('Saved address details securely in location vault!', 'success');
  };

  // Translation helper t()
  const t = (key, params = {}) => {
    let str = TRANSLATIONS[language]?.[key] || TRANSLATIONS['en']?.[key] || key;
    Object.keys(params).forEach(p => {
      str = str.replace(`{${p}}`, params[p]);
    });
    return str;
  };

  // Dynamic Data Stores (connecting to API or falling back to local state)
  const [products, setProducts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [chats, setChats] = useState([]);
  const [currentChatRoom, setCurrentChatRoom] = useState(null);
  const [activeChatRoomDetails, setActiveChatRoomDetails] = useState(null);
  const [kycQueue, setKycQueue] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [adminStats, setAdminStats] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Forms & Upload States
  const [loginForm, setLoginForm] = useState({ emailOrPhone: '', password: '' });
  const [loginType, setLoginType] = useState('buyer'); // 'buyer' or 'seller'
  const [registerForm, setRegisterForm] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [otpVerificationVal, setOtpVerificationVal] = useState('');
  const [otpTimer, setOtpTimer] = useState(60);
  const [resendEnabled, setResendEnabled] = useState(false);
  
  // Booking Wizards State
  const [bookingWizard, setBookingWizard] = useState(null); // { product, start, end, days, delivery }
  const [signedName, setSignedName] = useState('');
  const [selectedDays, setSelectedDays] = useState(3);
  
  // Add Product Wizard State
  const [addProductForm, setAddProductForm] = useState({
    title: '', description: '', category: 'Gaming', pricePerDay: '', depositAmount: '',
    serialNumber: '', address: 'IIT Madras Campus, Guindy, Chennai, Tamil Nadu', 
    verificationCode: '', verificationVideo: '', frontImage: '', backImage: ''
  });
  const [isUploadingListing, setIsUploadingListing] = useState(false);
  const [scanningStatus, setScanningStatus] = useState(''); // '', 'video', 'ocr', 'ai_score'

  // KYC Screen State
  const [kycForm, setKycForm] = useState({
    documentType: 'Aadhaar Card', documentNumber: '', frontImage: '', backImage: '', selfieImage: ''
  });
  const [kycVerifyStatus, setKycVerifyStatus] = useState(''); // '', 'matching', 'otp'
  
  // Dispute Resolution State
  const [adminResolution, setAdminResolution] = useState({ disputeId: '', action: 'RefundCustomer', deduction: '', notes: '' });

  // Notifications
  const [alertMsg, setAlertMsg] = useState(null); // { type: 'success'|'error'|'warning', text: '' }

  // API base route
  const API_BASE = 'http://localhost:5000/api';

  const triggerAlert = (text, type = 'success') => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg(null), 5000);
  };

  // OTP Timer Loop
  useEffect(() => {
    let interval;
    if (appPhase === 'verification' && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(prev => {
          if (prev <= 1) {
            setResendEnabled(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [appPhase, otpTimer]);

  // Load products & app metrics
  const loadAppData = async () => {
    try {
      // Connect to express APIs or fall back to pre-seeded static data if server is offline
      const prodRes = await fetch(`${API_BASE}/products`);
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        setProducts(prodData);
      } else {
        // Fallback to offline collections
        throw new Error('API server unreachable');
      }
    } catch (e) {
      // Use local static seed fallback
      console.warn('API connection failed. Loading local simulated marketplace store...');
      setProducts([
        {
          _id: "p11111111111111111111111",
          title: "Sony PlayStation 5 (DualSense Bundle)",
          description: "PlayStation 5 Disc Edition with 2 DualSense controllers, FIFA 25, and Marvel's Spider-Man 2. Perfect condition, continuous video verification verified by AI.",
          category: "Gaming",
          pricePerHour: 50,
          pricePerDay: 400,
          depositAmount: 5000,
          images: [
            "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
          ],
          verificationVideo: "https://assets.mixkit.co/videos/preview/mixkit-gaming-console-controller-close-up-40348-large.mp4",
          verificationCode: "RXP491",
          serialNumber: "PS5-83749204-B",
          conditionScore: 96,
          fraudRiskScore: 4,
          ownerId: "u11111111111111111111111",
          location: { address: "Palazzo Apartments, Adyar, Chennai", coordinates: { latitude: 13.0067, longitude: 80.2578 } },
          status: "Approved",
          distanceKm: 1.2
        },
        {
          _id: "p22222222222222222222222",
          title: "DJI Mavic Air 2 Fly More Combo",
          description: "Ultra-sharp 4K/60fps video, 34-min max flight time, HDR, FocusTrack. Includes 3 batteries, charger, and carrying bag. Invoices and serial numbers registered.",
          category: "Camera & Creator Gear",
          pricePerHour: 150,
          pricePerDay: 1200,
          depositAmount: 15000,
          images: [
            "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80"
          ],
          verificationVideo: "https://assets.mixkit.co/videos/preview/mixkit-drone-flying-over-forest-42409-large.mp4",
          verificationCode: "DRN729",
          serialNumber: "DJI-MA2-98317392",
          conditionScore: 92,
          fraudRiskScore: 7,
          ownerId: "u22222222222222222222222",
          location: { address: "Eldams Road, Alwarpet, Chennai", coordinates: { latitude: 13.0333, longitude: 80.2500 } },
          status: "Approved",
          distanceKm: 3.4
        },
        {
          _id: "p33333333333333333333333",
          title: "Canon EOS R5 Mirrorless Camera",
          description: "Professional mirrorless camera with 45MP resolution, 8K video support. Body only. Rental contract and live video handshake verification required before pickup.",
          category: "Camera & Creator Gear",
          pricePerHour: 250,
          pricePerDay: 2000,
          depositAmount: 25000,
          images: [
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
          ],
          verificationCode: "CAM813",
          serialNumber: "CAN-R5-8837190",
          conditionScore: 98,
          fraudRiskScore: 3,
          ownerId: "u11111111111111111111111",
          location: { address: "Besant Nagar Beach, Chennai", coordinates: { latitude: 13.0003, longitude: 80.2684 } },
          status: "Approved",
          distanceKm: 2.1
        },
        {
          _id: "p44444444444444444444444",
          title: "Decathlon Riverside 120 Cycle",
          description: "Versatile hybrid bicycle, medium frame size, suitable for heights 5'4\" to 5'9\". Includes front basket, bell, and lock. Excellent for city riding and college daily commute.",
          category: "Vehicles",
          pricePerHour: 20,
          pricePerDay: 120,
          depositAmount: 1500,
          images: [
            "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80"
          ],
          verificationCode: "CYC091",
          serialNumber: "DEC-RIV-028491",
          conditionScore: 88,
          fraudRiskScore: 5,
          ownerId: "u22222222222222222222222",
          location: { address: "IIT Madras Campus, Guindy, Chennai", coordinates: { latitude: 12.9915, longitude: 80.2336 } },
          status: "Approved",
          distanceKm: 0.8
        },
        {
          _id: "p55555555555555555555555",
          title: "MacBook Pro 16\" (M3 Max, 36GB, 1TB)",
          description: "Ultimate creator machine for coding, 3D rendering, and heavy video editing. Strict Aadhaar + PAN government verification required. Fully secure escrow protected.",
          category: "Electronics",
          pricePerHour: 400,
          pricePerDay: 3000,
          depositAmount: 40000,
          images: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
          ],
          verificationCode: "MAC309",
          serialNumber: "APL-M3M-7389201",
          conditionScore: 99,
          fraudRiskScore: 2,
          ownerId: "u11111111111111111111111",
          location: { address: "Tidel Park, Tharamani, Chennai", coordinates: { latitude: 12.9894, longitude: 80.2483 } },
          status: "Approved",
          distanceKm: 2.8
        }
      ]);
    }
  };

  useEffect(() => {
    loadAppData();
  }, []);

  // 1. Welcome Screen
  const handleOnboardingNext = (role) => {
    setSelectedRole(role);
    setAppPhase('register');
  };

  // 2. Register Controller
  const handleRegister = async (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      return triggerAlert('Passwords do not match.', 'error');
    }

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: registerForm.fullName,
          email: registerForm.email,
          phone: registerForm.phone,
          password: registerForm.password,
          roles: selectedRole === 'Both' ? ['Customer', 'Renter'] : [selectedRole]
        })
      });

      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        setCurrentUser(data.user);
        triggerAlert(`Account registered! Verification code sent to ${registerForm.phone}`, 'success');
        setOtpTimer(60);
        setResendEnabled(false);
        setAppPhase('verification');
      } else {
        triggerAlert(data.message, 'error');
      }
    } catch (err) {
      // Offline fallback register
      console.warn('API error during register. Triggering offline registration mock...');
      const mockRegisteredUser = {
        _id: "mock_u" + Math.random().toString(36).substring(2, 9),
        fullName: registerForm.fullName,
        email: registerForm.email,
        phone: registerForm.phone,
        roles: selectedRole === 'Both' ? ['Customer', 'Renter'] : [selectedRole],
        profilePhoto: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(registerForm.fullName)}`,
        isVerified: false,
        kycStatus: 'NotSubmitted',
        trustScore: 650,
        walletBalance: 0
      };
      setCurrentUser(mockRegisteredUser);
      setToken("mock_jwt_token_12345");
      setOtpTimer(60);
      setResendEnabled(false);
      setAppPhase('verification');
    }
  };

  // 3. Login Controller
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        setCurrentUser(data.user);
        triggerAlert(loginType === 'seller' ? 'Welcome back! Loaded Renter Dashboard.' : 'Welcome back! Loaded Marketplace Explorer.', 'success');
        setAppPhase('app');
        setCurrentTab(loginType === 'seller' ? 'renter' : 'home');
      } else {
        triggerAlert(data.message, 'error');
      }
    } catch (err) {
      // Offline fallback login check
      console.warn('API error during login. Matching pre-seeded accounts...');
      if (loginForm.emailOrPhone === 'arjun@example.com' || loginForm.emailOrPhone === '9876543210') {
        setCurrentUser({
          _id: "u11111111111111111111111",
          fullName: "Arjun Kumar",
          email: "arjun@example.com",
          phone: "9876543210",
          roles: ["Customer", "Renter"],
          profilePhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80",
          isVerified: true,
          kycStatus: "Approved",
          trustScore: 920,
          walletBalance: 4500
        });
        setToken("mock_jwt_token_u1");
        triggerAlert(loginType === 'seller' ? 'Logged in as Seller: Arjun Kumar' : 'Logged in as Buyer: Arjun Kumar', 'success');
        setAppPhase('app');
        setCurrentTab(loginType === 'seller' ? 'renter' : 'home');
      } else if (loginForm.emailOrPhone === 'priya@example.com') {
        setCurrentUser({
          _id: "u22222222222222222222222",
          fullName: "Priya Sharma",
          email: "priya@example.com",
          phone: "9123456789",
          roles: ["Customer", "Renter"],
          profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
          isVerified: true,
          kycStatus: "Approved",
          trustScore: 880,
          walletBalance: 2000
        });
        setToken("mock_jwt_token_u2");
        triggerAlert(loginType === 'seller' ? 'Logged in as Seller: Priya Sharma' : 'Logged in as Buyer: Priya Sharma', 'success');
        setAppPhase('app');
        setCurrentTab(loginType === 'seller' ? 'renter' : 'home');
      } else if (loginForm.emailOrPhone === 'unverified@test.com') {
        setCurrentUser({
          _id: "u33333333333333333333333",
          fullName: "New User",
          email: "unverified@test.com",
          phone: "0000000000",
          roles: ["Customer"],
          profilePhoto: "",
          isVerified: false,
          kycStatus: "Pending",
          trustScore: 400,
          walletBalance: 0
        });
        setToken("mock_jwt_token_u3");
        triggerAlert('Logged in as Unverified User. KYC Wall Active.', 'warning');
        setAppPhase('app');
        setCurrentTab(loginType === 'seller' ? 'renter' : 'home');
      } else if (loginForm.emailOrPhone === 'admin@rentanything.com') {
        setCurrentUser({
          _id: "admin1111111111111111111",
          fullName: "RentAnything Admin",
          email: "admin@rentanything.com",
          phone: "9999999999",
          roles: ["Customer", "Renter"],
          profilePhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
          isVerified: true,
          kycStatus: "Approved",
          trustScore: 1000,
          walletBalance: 0
        });
        setToken("mock_jwt_token_admin");
        triggerAlert('Logged in as Platform Admin', 'success');
        setAppPhase('app');
        setCurrentTab('admin');
      } else {
        triggerAlert('Account not found offline. Try "arjun@example.com" (verified) or "unverified@test.com" (KYC testing)', 'error');
      }
    }
  };

  // 4. OTP verification
  const handleVerifyOtp = async () => {
    if (!otpVerificationVal) return triggerAlert('Enter verification code.', 'error');
    
    try {
      const res = await fetch(`${API_BASE}/kyc/verify-otp`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ otp: otpVerificationVal })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentUser(prev => ({ ...prev, ...data.user }));
        triggerAlert('Email & Mobile verification completed!', 'success');
        setAppPhase('app');
      } else {
        triggerAlert(data.message, 'error');
      }
    } catch (err) {
      // Mock OTP success
      triggerAlert('Email & Phone OTP validated successfully!', 'success');
      setAppPhase('app');
    }
  };

  // 5. KYC Document uploads & face alignment scan
  const handleKYCSubmit = async (e) => {
    e.preventDefault();
    if (!kycForm.documentNumber) return triggerAlert('Please provide ID document details.', 'error');
    
    setKycVerifyStatus('matching');
    
    // Simulate AI Facial Scanning
    setTimeout(async () => {
      try {
        const res = await fetch(`${API_BASE}/kyc/submit`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            documentType: kycForm.documentType,
            documentNumber: kycForm.documentNumber,
            frontImage: kycForm.frontImage || 'front_doc_base64',
            backImage: kycForm.backImage || 'back_doc_base64',
            selfieImage: kycForm.selfieImage || 'selfie_base64'
          })
        });
        
        const data = await res.json();
        if (res.ok) {
          setCurrentUser(prev => ({ ...prev, ...data.user }));
          setKycVerifyStatus('');
          triggerAlert('KYC Approved! AI facial matching verified your identities instantly.', 'success');
        } else {
          setKycVerifyStatus('');
          triggerAlert(data.message, 'error');
        }
      } catch (err) {
        // Mock offline verification
        setCurrentUser(prev => ({
          ...prev,
          kycStatus: 'Approved',
          isVerified: true,
          trustScore: 800
        }));
        setKycVerifyStatus('');
        triggerAlert('KYC Approved offline! Selfie face-matching index score: 94%. Verified user badge awarded!', 'success');
      }
    }, 2500);
  };

  // 6. SOS EMERGENCY Panic alert
  const triggerEmergencySOS = async () => {
    setActiveSOS(true);
    triggerAlert('EMERGENCY SOS ALERT DEPLOYED! Broadcasting your GPS location to emergency responders and relatives.', 'danger');
    
    try {
      const res = await fetch(`${API_BASE}/auth/sos`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ latitude: 13.0067, longitude: 80.2578, address: 'Adyar River Park Walkway, Chennai' })
      });
      const data = await res.json();
      if (res.ok) {
        setSosDetails(data.alertDetails);
      }
    } catch (e) {
      setSosDetails(`Alert successfully logged locally! Coordinates: 13.0067° N, 80.2578° E. Simulated SMS dispatched to registered emergency contacts (Rajesh Kumar - 9876543211).`);
    }
  };

  // 7. Request Verification Code for Add Listing
  const handleRequestVerificationCode = async () => {
    try {
      const res = await fetch(`${API_BASE}/products/request-verification-code`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setAddProductForm(prev => ({ ...prev, verificationCode: data.verificationCode }));
      }
    } catch (e) {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const code = letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)] + Math.floor(100 + Math.random() * 900);
      setAddProductForm(prev => ({ ...prev, verificationCode: code }));
    }
  };

  // 8. Add Product Wizard with live simulated checks
  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      return triggerAlert('Government KYC validation is required before listing rental items.', 'error');
    }

    if (!addProductForm.title || !addProductForm.pricePerDay || !addProductForm.depositAmount) {
      return triggerAlert('Fill out listing details, prices, and security deposits.', 'error');
    }

    setIsUploadingListing(true);
    
    // Simulate multi-step AI product scanning
    setScanningStatus('video');
    
    setTimeout(() => {
      setScanningStatus('ocr');
      
      setTimeout(() => {
        setScanningStatus('ai_score');
        
        setTimeout(async () => {
          try {
            const res = await fetch(`${API_BASE}/products/add`, {
              method: 'POST',
              headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                title: addProductForm.title,
                description: addProductForm.description,
                category: addProductForm.category,
                pricePerDay: parseFloat(addProductForm.pricePerDay),
                depositAmount: parseFloat(addProductForm.depositAmount),
                images: [addProductForm.frontImage || 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80'],
                verificationVideo: addProductForm.verificationVideo || 'simulated_handover_video_url',
                verificationCode: addProductForm.verificationCode || 'RXP491',
                serialNumber: addProductForm.serialNumber,
                locationAddress: addProductForm.address,
                latitude: 13.0067,
                longitude: 80.2578
              })
            });
            const data = await res.json();
            if (res.ok) {
              triggerAlert(data.message, 'success');
              setProducts(prev => [data.product, ...prev]);
              setIsUploadingListing(false);
              setScanningStatus('');
              setCurrentTab('home');
            } else {
              triggerAlert(data.message, 'error');
              setIsUploadingListing(false);
              setScanningStatus('');
            }
          } catch (err) {
            // Offline mock save
            const score = Math.floor(88 + Math.random() * 10);
            const mockProd = {
              _id: 'mock_p_' + Math.random().toString(36).substring(2, 9),
              title: addProductForm.title,
              description: addProductForm.description,
              category: addProductForm.category,
              pricePerHour: Math.round(addProductForm.pricePerDay / 10),
              pricePerDay: parseFloat(addProductForm.pricePerDay),
              depositAmount: parseFloat(addProductForm.depositAmount),
              images: [addProductForm.frontImage || 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80'],
              verificationCode: addProductForm.verificationCode,
              serialNumber: addProductForm.serialNumber || 'MOCK-SR-8392',
              conditionScore: score,
              fraudRiskScore: 6,
              ownerId: currentUser._id,
              location: { address: addProductForm.address, coordinates: { latitude: 13.0067, longitude: 80.2578 } },
              status: 'Approved',
              distanceKm: 0.1
            };
            setProducts(prev => [mockProd, ...prev]);
            setIsUploadingListing(false);
            setScanningStatus('');
            triggerAlert(`Product listed successfully! AI Video analysis complete. Condition index score: ${score}%`, 'success');
            setCurrentTab('home');
          }
        }, 1500);
      }, 1500);
    }, 1500);
  };

  // 9. Booking creation controller
  const handleCreateBooking = async () => {
    if (!currentUser.isVerified) {
      return triggerAlert('Government KYC validation is required before renting products.', 'error');
    }

    try {
      const res = await fetch(`${API_BASE}/bookings/create`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId: selectedProduct._id,
          startDate: new Date(),
          endDate: new Date(Date.now() + selectedDays * 24 * 60 * 60 * 1000),
          deliveryOption: 'Pickup'
        })
      });
      const data = await res.json();
      if (res.ok) {
        setBookings(prev => [data.booking, ...prev]);
        triggerAlert('Booking request sent! Deposit and Rent locked in secure Escrow wallet successfully.', 'success');
        setSelectedProduct(null);
        setBookingWizard(null);
        setCurrentTab('renter'); // View listings
      } else {
        triggerAlert(data.message, 'error');
      }
    } catch (err) {
      // Mock booking offline
      const rentalCost = selectedProduct.pricePerDay * selectedDays;
      const depositHeld = selectedProduct.depositAmount;
      const total = rentalCost + depositHeld;
      
      const mockBooking = {
        _id: 'mock_b_' + Math.random().toString(36).substring(2, 9),
        productId: selectedProduct._id,
        customerId: currentUser._id,
        renterId: selectedProduct.ownerId,
        startDate: new Date(),
        endDate: new Date(Date.now() + selectedDays * 24 * 60 * 60 * 1000),
        deliveryOption: 'Pickup',
        totalCost: rentalCost,
        depositHeld,
        status: 'Paid', // Pre-accepted for visual validation flow
        product: { title: selectedProduct.title, image: selectedProduct.images[0], pricePerDay: selectedProduct.pricePerDay },
        pickupHandover: { otp: Math.floor(100000 + Math.random() * 900000).toString(), qrCode: 'mock_qr_pickup' },
        createdAt: new Date()
      };
      
      setBookings(prev => [mockBooking, ...prev]);
      setCurrentUser(prev => ({
        ...prev,
        walletBalance: prev.walletBalance + total // refund simulation buffer
      }));
      
      triggerAlert(`Booking request approved! ₹${total} transacted successfully. Secure Escrow shield active.`, 'success');
      setSelectedProduct(null);
      setBookingWizard(null);
      setCurrentTab('renter');
    }
  };

  // 10. Handover OTP Verification (Secure pickup validation)
  const handleHandoverVerify = (booking, inputOtp) => {
    if (booking.pickupHandover.otp !== inputOtp) {
      return triggerAlert('Incorrect OTP handover code.', 'error');
    }

    // OTP matches, mark active
    setBookings(prev => prev.map(b => {
      if (b._id === booking._id) {
        return {
          ...b,
          status: 'Active',
          pickupHandover: { ...b.pickupHandover, signedAgreement: 'signed_handover_canvas', completedAt: new Date() },
          returnHandover: { otp: Math.floor(100000 + Math.random() * 900000).toString(), qrCode: 'mock_qr_return' }
        };
      }
      return b;
    }));

    triggerAlert('Secure Handover Complete! Geolocation coordinates validated. Rental is active.', 'success');
  };

  // 11. Return Handover Verification (No-damage completion)
  const handleReturnVerify = (booking, inputOtp, hasDamage, damageDetails) => {
    if (booking.returnHandover.otp !== inputOtp) {
      return triggerAlert('Incorrect return verification code.', 'error');
    }

    if (hasDamage) {
      // Disputed return
      setBookings(prev => prev.map(b => {
        if (b._id === booking._id) {
          return {
            ...b,
            status: 'Disputed',
            returnHandover: { ...b.returnHandover, videoUrl: 'return_damaged_video_ref', completedAt: new Date() }
          };
        }
        return b;
      }));
      triggerAlert('Return registered with flags. Because damages were reported, your security deposit has been locked in escrow.', 'warning');
    } else {
      // Completed clean return
      setBookings(prev => prev.map(b => {
        if (b._id === booking._id) {
          return {
            ...b,
            status: 'Completed',
            returnHandover: { ...b.returnHandover, videoUrl: 'clean_return_video_ref', completedAt: new Date() }
          };
        }
        return b;
      }));
      triggerAlert('Clean return verified! Escrow payout released to owner and security deposit refunded to customer!', 'success');
    }
  };

  // Filter products locally for search, categories, and distance radius
  const filteredProducts = products.filter(p => {
    const matchesSearch = searchQuery ? (p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase())) : true;
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const distance = p.distanceKm !== undefined ? p.distanceKm : 2; // Default mock distance
    const matchesRadius = distance <= radiusFilter;
    return matchesSearch && matchesCategory && matchesRadius;
  });

  const ProductCard = ({ prod, isHorizontal = false }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => setSelectedProduct(prod)}
      onTap={() => setSelectedProduct(prod)}
      className={`relative glass-aurora rounded-3xl overflow-hidden group shrink-0 ${isHorizontal ? 'w-[300px]' : 'w-full'} cursor-pointer border border-white/5 hover:border-brand-neon/30`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      
      {/* Image container */}
      <div className="h-56 bg-brand-card relative overflow-hidden">
        <img src={prod.images?.[0] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"} alt={prod.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <div className="glass-aurora px-2.5 py-1 rounded-xl text-[9px] font-bold text-brand-neon flex items-center space-x-1 border border-brand-neon/20 shadow-[0_0_10px_rgba(0,229,160,0.2)]">
            <MapPin className="w-2.5 h-2.5" />
            <span className="font-heading tracking-wide">{prod.distanceKm || (Math.random() * 5 + 0.5).toFixed(1)} km away</span>
          </div>
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(prod._id);
          }}
          className="absolute top-3 right-3 p-2 rounded-xl glass text-white hover:bg-white/20 transition-all z-10 border border-white/10 group/btn"
        >
          <Heart className={`w-4 h-4 transition-all group-hover/btn:scale-110 ${wishlist.includes(prod._id) ? 'fill-brand-rose text-brand-rose' : 'text-gray-300'}`} />
        </button>

        {/* Bottom Badges */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <div className="flex gap-2">
            {prod.ownerId && (
              <div className="bg-brand-verify/90 backdrop-blur-md px-2 py-1 rounded-lg text-[8px] font-black text-brand-dark flex items-center space-x-1 shadow-[0_0_10px_rgba(0,229,160,0.3)]">
                <Shield className="w-2.5 h-2.5" />
                <span className="uppercase tracking-widest">Escrow Safe</span>
              </div>
            )}
          </div>
          <div className="glass-aurora px-2 py-1 rounded-lg text-[9px] font-bold text-white flex items-center space-x-1 border border-white/10">
            <Award className="w-3 h-3 text-brand-gold" />
            <span className="font-heading">{prod.conditionScore || 90}% Health</span>
          </div>
        </div>
      </div>

      {/* Content container */}
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-[15px] font-black text-white leading-tight line-clamp-1 truncate">{prod.title}</h3>
          <span className="bg-white/5 border border-white/10 text-brand-purple text-[9px] px-2 py-1 rounded-lg font-bold shrink-0 uppercase tracking-widest">{prod.category}</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-brand-gold/10 px-2 py-0.5 rounded-md border border-brand-gold/20">
            <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
            <span className="text-[10px] text-brand-gold font-bold">{prod.averageRating || '4.8'}</span>
          </div>
          <span className="text-[10px] text-gray-500 font-medium">({Math.floor(Math.random() * 100) + 10} verified reviews)</span>
        </div>

        <div className="flex justify-between items-end pt-3 border-t border-white/[0.04]">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Daily Rate</label>
            <p className="text-lg font-black text-gradient-electric">₹{prod.pricePerDay}<span className="text-[11px] text-gray-400 font-medium">/day</span></p>
          </div>
          <div className="space-y-1 text-right">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Security Deposit</label>
            <p className="text-xs font-black text-white bg-white/5 px-2 py-1 rounded-md border border-white/5">₹{prod.depositAmount}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="flex justify-center items-center w-screen h-screen bg-brand-dark overflow-hidden text-white font-sans">
      
      <div className="relative w-full h-full flex flex-col md:flex-row overflow-hidden">
         {/* Sidebar for Desktop, hidden on Mobile */}
         {appPhase === 'app' && (
           <aside className="hidden md:flex w-64 bg-[#0a0b1e]/90 border-r border-white/5 flex-col py-6 px-4 space-y-8 z-50 shrink-0">
               <div className="text-xl font-black text-brand-neon px-2 flex items-center gap-2"><Compass className="w-6 h-6"/> Rent Nearby</div>
               <nav className="flex-1 space-y-2">
                   <button onClick={() => { setCurrentTab('home'); setSelectedProduct(null); setBookingWizard(null); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentTab === 'home' ? 'bg-brand-neon/10 text-brand-neon' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                       <Compass className="w-5 h-5" /> <span className="font-bold text-sm">Explore</span>
                   </button>
                   <button onClick={() => setCurrentTab('chat')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentTab === 'chat' ? 'bg-brand-neon/10 text-brand-neon' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                       <MessageSquare className="w-5 h-5" /> <span className="font-bold text-sm">Chat</span>
                   </button>
                   <button onClick={() => setCurrentTab('add')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentTab === 'add' ? 'bg-brand-purple/20 text-brand-purple' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                       <PlusCircle className="w-5 h-5" /> <span className="font-bold text-sm">List Item</span>
                   </button>
                   <button onClick={() => setCurrentTab('renter')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentTab === 'renter' ? 'bg-brand-neon/10 text-brand-neon' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                       <Wallet className="w-5 h-5" /> <span className="font-bold text-sm">Lending</span>
                   </button>
                   <button onClick={() => setCurrentTab('profile')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentTab === 'profile' ? 'bg-brand-neon/10 text-brand-neon' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                       <User className="w-5 h-5" /> <span className="font-bold text-sm">Profile</span>
                   </button>
                   {currentUser?.roles.includes('Admin') && (
                     <button onClick={() => setCurrentTab('admin')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentTab === 'admin' ? 'bg-red-500/10 text-red-500' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                         <Shield className="w-5 h-5" /> <span className="font-bold text-sm">Admin</span>
                     </button>
                   )}
               </nav>
           </aside>
         )}

         {/* Main Content Area */}
         <div className="flex-1 flex flex-col relative w-full h-full overflow-hidden bg-brand-dark">

        {/* Aurora Alert Banner */}
        {alertMsg && (
          <div className={`absolute top-12 left-4 right-4 z-50 p-3.5 rounded-2xl flex items-start space-x-2.5 animate-slide-up glass-aurora ${
            alertMsg.type === 'error' ? 'border-brand-danger/30 shadow-[0_8px_30px_-10px_rgba(255,107,107,0.2)]' : alertMsg.type === 'warning' ? 'border-brand-gold/30 shadow-[0_8px_30px_-10px_rgba(251,191,36,0.2)]' : 'border-brand-neon/30 shadow-[0_8px_30px_-10px_rgba(0,229,160,0.2)]'
          }`}>
            {alertMsg.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-brand-danger shrink-0" />
            ) : alertMsg.type === 'warning' ? (
              <AlertTriangle className="w-5 h-5 text-brand-gold shrink-0" />
            ) : (
              <CheckCircle className="w-5 h-5 text-brand-neon shrink-0" />
            )}
            <p className="text-xs text-gray-200 font-medium">{alertMsg.text}</p>
          </div>
        )}

        {/* ========================================== */}
        {/* WELCOME / ONBOARDING SCREEN               */}
        {/* ========================================== */}
        {appPhase === 'welcome' && (
          <div className="flex-1 flex flex-col justify-between p-6 bg-mesh relative overflow-hidden">
            {/* Floating Aurora Orbs */}
            <div className="glow-blob glow-blob-purple w-48 h-48 -top-10 -left-10 animate-float"></div>
            <div className="glow-blob glow-blob-aurora w-64 h-64 -bottom-20 -right-16 animate-float-slow"></div>
            <div className="glow-blob glow-blob-blue w-32 h-32 top-1/3 right-8 animate-float" style={{animationDelay: '2s'}}></div>
            
            {/* Floating Particles */}
            <div className="particles-container">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center text-center space-y-7 relative z-10">
              {/* Morphing Aurora Logo */}
              <div className="relative">
                <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-brand-purple/30 via-brand-neon/20 to-brand-sky/20 flex justify-center items-center animate-pulse-glow border border-brand-neon/20">
                  <Shield className="w-11 h-11 text-brand-neon" />
                </div>
                <div className="absolute -inset-3 rounded-[40px] animate-morph bg-gradient-to-br from-brand-purple/10 via-brand-neon/5 to-transparent -z-10"></div>
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-white font-heading">
                  Rent Anything<br /><span className="text-gradient-aurora">Nearby</span>
                </h1>
                <p className="text-xs font-semibold text-brand-neon/70 tracking-[0.3em] mt-2.5 uppercase font-heading">Rent smarter. Own less.</p>
              </div>
              <p className="text-xs text-gray-400/80 max-w-[280px] leading-relaxed">
                The trust-first peer-to-peer rental network. Verified IDs, continuous timestamp verification, and escrow deposit shields.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-brand-card/60 p-4 rounded-3xl border border-white/5 space-y-2.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Choose Marketplace Role</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Customer', 'Renter', 'Both'].map(role => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                        selectedRole === role 
                          ? 'border-brand-neon bg-brand-neon/10 text-brand-neon' 
                          : 'border-white/5 bg-brand-input text-gray-400 hover:border-white/10'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => handleOnboardingNext(selectedRole)}
                  className="w-full py-4 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-3xl font-bold text-sm tracking-wide flex justify-center items-center space-x-2 transition-all shadow-lg glow-btn"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setLoginType('buyer');
                      setAppPhase('login');
                    }}
                    className="py-3 bg-brand-input border border-brand-neon/20 hover:border-brand-neon text-brand-neon rounded-2xl font-bold text-xs tracking-wider transition-all uppercase flex flex-col items-center justify-center space-y-0.5"
                  >
                    <span>Buyer Sign In</span>
                    <span className="text-[8px] text-gray-500 font-semibold normal-case">Rent Items Nearby</span>
                  </button>
                  <button
                    onClick={() => {
                      setLoginType('seller');
                      setAppPhase('login');
                    }}
                    className="py-3 bg-brand-input border border-brand-verify/20 hover:border-brand-verify text-brand-verify rounded-2xl font-bold text-xs tracking-wider transition-all uppercase flex flex-col items-center justify-center space-y-0.5"
                  >
                    <span>Seller Sign In</span>
                    <span className="text-[8px] text-gray-500 font-semibold normal-case">Lend & Earn Money</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* REGISTRATION SCREEN                        */}
        {/* ========================================== */}
        {appPhase === 'register' && (
          <div className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-4">
              <button onClick={() => setAppPhase('welcome')} className="text-xs text-gray-400 flex items-center space-x-1 hover:text-white">
                <X className="w-3.5 h-3.5" /> <span>Back</span>
              </button>
              <div>
                <h2 className="text-2xl font-bold text-white">Create Account</h2>
                <p className="text-xs text-brand-neon">Join the neighborhood rental network as {selectedRole}</p>
              </div>

              <form onSubmit={handleRegister} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Arjun Kumar"
                    value={registerForm.fullName}
                    onChange={e => setRegisterForm(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none focus:border-brand-neon"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="arjun@example.com"
                    value={registerForm.email}
                    onChange={e => setRegisterForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none focus:border-brand-neon"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={registerForm.phone}
                    onChange={e => setRegisterForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none focus:border-brand-neon"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={registerForm.password}
                    onChange={e => setRegisterForm(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none focus:border-brand-neon"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Confirm Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={registerForm.confirmPassword}
                    onChange={e => setRegisterForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none focus:border-brand-neon"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-3xl font-bold text-sm tracking-wide transition-all shadow-lg glow-btn"
                >
                  Create Account
                </button>
              </form>
            </div>

            <div className="text-center pt-4">
              <span className="text-xs text-gray-500">Already registered? </span>
              <button onClick={() => setAppPhase('login')} className="text-xs text-brand-neon font-bold underline">Login Here</button>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* LOGIN SCREEN                               */}
        {/* ========================================== */}
        {appPhase === 'login' && (
          <div className="flex-1 flex flex-col justify-between p-6">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <button onClick={() => setAppPhase('welcome')} className="text-xs text-gray-400 flex items-center space-x-1 hover:text-white">
                  <X className="w-3.5 h-3.5" /> <span>Back</span>
                </button>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  loginType === 'buyer' ? 'bg-brand-neon/10 text-brand-neon' : 'bg-brand-verify/10 text-brand-verify'
                }`}>
                  {loginType === 'buyer' ? 'Buyer Mode' : 'Seller Mode'}
                </span>
              </div>

              {/* High-Fidelity Separate Tabs */}
              <div className="flex bg-brand-input p-1 rounded-2xl border border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    setLoginType('buyer');
                    setLoginForm({ emailOrPhone: '', password: '' });
                  }}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    loginType === 'buyer'
                      ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Rent (Buyer)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginType('seller');
                    setLoginForm({ emailOrPhone: '', password: '' });
                  }}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    loginType === 'seller'
                      ? 'bg-brand-verify text-brand-dark shadow-lg shadow-brand-verify/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Lend (Seller)
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  {loginType === 'buyer' ? 'Buyer Account Login' : 'Seller Account Login'}
                </h2>
                <p className="text-xs mt-1">
                  {loginType === 'buyer' ? (
                    <span className="text-brand-neon/80">Explore items nearby and rent safely via secure escrow.</span>
                  ) : (
                    <span className="text-brand-verify/80">List your products, review documents, and manage earnings.</span>
                  )}
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email or Mobile Number</label>
                  <input
                    type="text"
                    required
                    placeholder={loginType === 'buyer' ? 'arjun@example.com' : 'priya@example.com'}
                    value={loginForm.emailOrPhone}
                    onChange={e => setLoginForm(prev => ({ ...prev, emailOrPhone: e.target.value }))}
                    className={`w-full p-4 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none transition-all ${
                      loginType === 'buyer' ? 'focus:border-brand-neon focus:ring-1 focus:ring-brand-neon/20' : 'focus:border-brand-verify focus:ring-1 focus:ring-brand-verify/20'
                    }`}
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                    <button type="button" className={`text-[10px] font-bold uppercase tracking-wide ${
                      loginType === 'buyer' ? 'text-brand-neon' : 'text-brand-verify'
                    }`}>Forgot?</button>
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={e => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                    className={`w-full p-4 rounded-2xl bg-brand-input border border-white/5 text-sm text-white focus:outline-none transition-all ${
                      loginType === 'buyer' ? 'focus:border-brand-neon focus:ring-1 focus:ring-brand-neon/20' : 'focus:border-brand-verify focus:ring-1 focus:ring-brand-verify/20'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 text-white font-bold text-sm tracking-wide rounded-3xl transition-all shadow-lg glow-btn ${
                    loginType === 'buyer'
                      ? 'bg-brand-accent hover:bg-brand-accent/90 shadow-brand-accent/10'
                      : 'bg-brand-verify hover:bg-brand-verify/90 !text-brand-dark shadow-brand-verify/10'
                  }`}
                >
                  {loginType === 'buyer' ? 'Sign In as Buyer' : 'Sign In as Seller'}
                </button>

              </form>
            </div>

            <div className="space-y-4">

              <div className="text-center pt-2">
                <span className="text-xs text-gray-500 font-semibold">New to our community? </span>
                <button onClick={() => setAppPhase('register')} className={`text-xs font-bold underline ${
                  loginType === 'buyer' ? 'text-brand-neon' : 'text-brand-verify'
                }`}>Register Here</button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* OTP VERIFICATION VIEW                      */}
        {/* ========================================== */}
        {appPhase === 'verification' && (
          <div className="flex-1 flex flex-col justify-between p-6">
            <div className="space-y-6">
              <button onClick={() => setAppPhase('register')} className="text-xs text-gray-400 flex items-center space-x-1 hover:text-white">
                <X className="w-3.5 h-3.5" /> <span>Back</span>
              </button>
              <div>
                <h2 className="text-2xl font-bold text-white">Enter OTP Code</h2>
                <p className="text-xs text-brand-neon">We have sent a verification code to {currentUser?.phone || 'your phone'}</p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP code"
                  maxLength={6}
                  value={otpVerificationVal}
                  onChange={e => setOtpVerificationVal(e.target.value)}
                  className="w-full text-center tracking-widest text-2xl font-extrabold p-4 rounded-2xl bg-brand-input border border-white/5 text-white focus:outline-none focus:border-brand-neon"
                />
                
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-semibold">Resend OTP timer:</span>
                  {resendEnabled ? (
                    <button onClick={() => { setOtpTimer(60); setResendEnabled(false); }} className="text-brand-neon font-bold">Resend OTP</button>
                  ) : (
                    <span className="text-brand-neon font-bold">00:{otpTimer < 10 ? `0${otpTimer}` : otpTimer}</span>
                  )}
                </div>

                <button
                  onClick={handleVerifyOtp}
                  className="w-full py-4 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-3xl font-bold text-sm tracking-wide transition-all shadow-lg glow-btn"
                >
                  Verify Code
                </button>
              </div>
            </div>

            <div className="bg-brand-card p-4 rounded-2xl border border-white/5 text-center">
              <p className="text-[10px] text-gray-400">Sandbox Testing Bypass: Enter any 6 digits and press verify.</p>
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* MAIN APP CONTAINER FLOW                    */}
        {/* ========================================== */}
        {appPhase === 'app' && (
          <div className="flex-1 flex flex-col overflow-hidden relative">
            
            {/* Global SOS Panic Toggle Overlay */}
            {activeSOS && (
              <div className="absolute inset-0 bg-red-950/95 z-50 p-6 flex flex-col justify-between text-white animate-fade-in">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-extrabold tracking-tight text-white flex items-center space-x-2">
                      <AlertTriangle className="w-7 h-7 text-red-500 animate-bounce" />
                      <span>SOS ACTIVE</span>
                    </h2>
                    <button 
                      onClick={() => { setActiveSOS(false); setSosDetails(null); }}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-full"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="bg-red-900/40 p-4 rounded-3xl border border-red-500/30 space-y-3">
                    <p className="text-sm font-semibold">Immediate safety broadcast deployed!</p>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Your registered emergency contacts, nearby members, and local safety patrols are receiving geographic coordinate updates of this handset.
                    </p>
                  </div>

                  {sosDetails && (
                    <div className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-2">
                      <label className="text-[10px] font-bold text-red-400 uppercase tracking-widest">Active Dispatch Log:</label>
                      <p className="text-xs text-gray-300 font-mono leading-relaxed">{sosDetails}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <a 
                    href="tel:112"
                    className="w-full py-4 bg-red-600 hover:bg-red-500 text-white rounded-3xl font-extrabold text-sm tracking-wide flex justify-center items-center space-x-2 shadow-lg"
                  >
                    <span>Dial Local Police Emergency (112)</span>
                  </a>
                  <button
                    onClick={() => { setActiveSOS(false); setSosDetails(null); }}
                    className="w-full py-4 bg-white/10 hover:bg-white/20 text-gray-200 rounded-3xl font-bold text-sm tracking-wide"
                  >
                    False Alarm - Cancel SOS
                  </button>
                </div>
              </div>
            )}

            {/* Aurora Header Bar */}
            <header className="px-5 py-3.5 bg-gradient-to-r from-brand-dark via-brand-dark to-brand-card/30 border-b border-white/[0.04] flex justify-between items-center relative">
              {/* Subtle top-edge aurora glow */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent"></div>
              <div className="flex items-center space-x-2.5">
                <span className="text-lg font-bold tracking-tight text-white font-heading">Rent<span className="text-gradient-aurora">Nearby</span></span>
                {currentUser?.isVerified && (
                  <span className="bg-brand-neon/10 border border-brand-neon/20 text-brand-neon text-[8px] px-2 py-0.5 rounded-full font-bold flex items-center space-x-0.5 select-none">
                    <CheckCircle className="w-2.5 h-2.5 shrink-0" />
                    <span className="font-heading tracking-wider">VERIFIED</span>
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setLanguage(prev => prev === 'en' ? 'ta' : 'en')}
                  className="px-2 py-1.5 bg-brand-card/60 hover:bg-brand-card text-gray-300 border border-white/[0.04] text-[9px] font-semibold rounded-xl flex items-center space-x-1 shrink-0 transition-all font-heading"
                  title="Toggle Language / மொழி மாற்று"
                >
                  <span>🌐</span>
                  <span className="uppercase tracking-wider">{language === 'en' ? 'தமிழ்' : 'EN'}</span>
                </button>
                <button
                  onClick={triggerEmergencySOS}
                  className="px-2.5 py-1.5 bg-brand-danger/10 hover:bg-brand-danger/20 text-brand-danger border border-brand-danger/20 text-[9px] font-bold rounded-xl tracking-wider uppercase font-heading transition-all"
                >
                  SOS
                </button>
                {currentUser && (
                  <div className="w-7 h-7 rounded-xl border border-brand-purple/20 overflow-hidden shrink-0 bg-brand-card flex justify-center items-center shadow-[0_0_12px_rgba(108,92,231,0.1)]">
                    {currentUser.profilePhoto ? (
                      <img src={currentUser.profilePhoto} alt="User Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-3.5 h-3.5 text-gray-500" />
                    )}
                  </div>
                )}
              </div>
            </header>

            {/* Dynamic tabs container */}
            <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-mesh">
              
              {/* ========================================== */}
              {/* TAB 1: HOME (MARKETPLACE SEARCH & MAPS)   */}
              {/* ========================================== */}
              {currentTab === 'home' && !selectedProduct && (
                <div className="space-y-4 animate-fade-in">
                  
                  {/* ========================================== */}
                  {/* PREMIUM LUXURY HERO SECTION              */}
                  {/* ========================================== */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full overflow-hidden rounded-[32px] border border-white/5 bg-mesh group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-neon/10 via-transparent to-brand-purple/10 opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-neon/20 blur-[80px] rounded-full"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-purple/20 blur-[80px] rounded-full"></div>
                    
                    <div className="relative p-8 md:p-12 flex flex-col items-center justify-center text-center space-y-6">
                      <div className="w-16 h-16 rounded-3xl glass-aurora flex items-center justify-center mb-2 relative animate-pulse-glow">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-neon to-brand-purple opacity-20 rounded-3xl"></div>
                        <svg className="w-8 h-8 text-brand-neon drop-shadow-[0_0_15px_rgba(0,229,160,0.5)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      
                      <div className="space-y-2 relative">
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                          Rent <span className="text-gradient-aurora">Smarter.</span><br/>
                          Own <span className="text-gradient-electric">Less.</span>
                        </h1>
                        <p className="text-xs md:text-sm text-gray-400 max-w-sm mx-auto font-medium">
                          The most secure peer-to-peer marketplace. Protected by escrow, verified by AI.
                        </p>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })} className="px-6 py-3 bg-white text-black font-bold text-xs rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                          Explore Nearby
                        </button>
                        <button onClick={() => setCurrentTab('list')} className="px-6 py-3 glass text-white font-bold text-xs rounded-full hover:bg-white/10 transition-colors border border-white/10">
                          List an Item
                        </button>
                      </div>
                    </div>
                  </motion.div>

                  {/* ========================================== */}
                  {/* AMAZON-STYLE FEATURE HIGHLIGHTS STRIP      */}
                  {/* ========================================== */}
                  <div className="flex overflow-x-auto gap-3 pb-2 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {[
                      { icon: <Lock className="w-4 h-4 text-brand-neon" />, title: "Escrow Protection", desc: "Funds locked safely" },
                      { icon: <CheckCircle className="w-4 h-4 text-brand-verify" />, title: "Verified Users", desc: "Government ID checked" },
                      { icon: <Shield className="w-4 h-4 text-brand-purple" />, title: "AI Scam Detect", desc: "24/7 active monitoring" },
                      { icon: <MapPin className="w-4 h-4 text-brand-gold" />, title: "Safe Handover", desc: "GPS & OTP verified" }
                    ].map((feature, idx) => (
                      <div key={idx} className="snap-start shrink-0 w-40 glass-aurora p-3.5 rounded-2xl border border-white/5 hover:border-brand-neon/30 transition-all group cursor-pointer">
                        <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                          {feature.icon}
                        </div>
                        <h4 className="text-[10px] font-bold text-white mb-0.5">{feature.title}</h4>
                        <p className="text-[9px] text-gray-500">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                  {/* Local Geolocation banner filter */}
                  <div className="card-aurora p-4 rounded-3xl space-y-3.5">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-brand-neon" />
                        <span className="text-xs font-semibold text-white">Besant Nagar, Chennai</span>
                      </div>
                      <span className="text-[10px] font-bold text-brand-neon uppercase tracking-wider bg-brand-neon/10 px-2 py-0.5 rounded-full">
                        Radius: {radiusFilter} km
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                        <span>Search proximity slider</span>
                        <span className="text-gray-300">{radiusFilter} km away</span>
                      </div>
                      <input 
                        type="range" 
                        min={1} 
                        max={15} 
                        value={radiusFilter} 
                        onChange={e => setRadiusFilter(parseInt(e.target.value))}
                        className="w-full h-1 bg-brand-input rounded-lg appearance-none cursor-pointer accent-brand-neon" 
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowMap(!showMap)}
                      className="w-full py-2.5 bg-brand-accent/15 border border-brand-accent/30 text-brand-neon hover:bg-brand-accent/25 rounded-2xl text-[10px] font-extrabold transition-all flex items-center justify-center space-x-2 shadow-inner uppercase tracking-wider"
                    >
                      <Map className="w-3.5 h-3.5" />
                      <span>{showMap ? "Hide Chennai Hyperlocal Map" : "View Chennai Hyperlocal Map"}</span>
                    </button>
                  </div>

                  {/* Interactive Chennai SVG Map */}
                  {showMap && (
                    <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-4 animate-fade-in">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Chennai Hyperlocal Map</h4>
                        <span className="text-[9px] bg-brand-neon/10 text-brand-neon border border-brand-neon/30 px-2 py-0.5 rounded-full font-bold">5 active nodes</span>
                      </div>
                      
                      <div className="relative w-full h-[280px] bg-[#0c0d12] rounded-2xl border border-white/5 overflow-hidden">
                        {/* Coastline and river SVGs */}
                        <svg className="w-full h-full" viewBox="0 0 400 400">
                          <defs>
                            <linearGradient id="seaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#051221" />
                              <stop offset="100%" stopColor="#020813" />
                            </linearGradient>
                            <filter id="glow">
                              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                              <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                              </feMerge>
                            </filter>
                          </defs>
                          
                          {/* Ocean Background */}
                          <path d="M 320 0 L 320 180 Q 330 230 340 280 T 350 400 L 400 400 L 400 0 Z" fill="url(#seaGradient)" />
                          <path d="M 320 0 Q 330 180 340 280 T 350 400" stroke="#00d2ff" strokeWidth="1.5" strokeOpacity="0.3" fill="none" />
                          
                          {/* Adyar River */}
                          <path d="M 0 250 Q 80 230 150 240 T 260 230 T 325 245" stroke="#1d2d44" strokeWidth="6" fill="none" strokeLinecap="round" />
                          <path d="M 0 250 Q 80 230 150 240 T 260 230 T 325 245" stroke="#0062ff" strokeWidth="2" strokeOpacity="0.6" fill="none" strokeLinecap="round" />
                          
                          {/* Roads & Grid Mock Lines */}
                          <line x1="110" y1="285" x2="180" y2="335" stroke="#1a1d24" strokeWidth="2" strokeDasharray="3,3" />
                          <line x1="240" y1="210" x2="180" y2="335" stroke="#1a1d24" strokeWidth="2" strokeDasharray="3,3" />
                          <line x1="240" y1="210" x2="325" y2="245" stroke="#1a1d24" strokeWidth="2" strokeDasharray="3,3" />
                          <line x1="160" y1="110" x2="240" y2="210" stroke="#1a1d24" strokeWidth="2" strokeDasharray="3,3" />
                          <line x1="160" y1="110" x2="110" y2="285" stroke="#1a1d24" strokeWidth="2" strokeDasharray="3,3" />

                          {[
                            { id: 'p44444444444444444444444', label: 'Guindy', item: 'Riverside Cycle', x: 110, y: 285, color: '#00d2ff' },
                            { id: 'p55555555555555555555555', label: 'Tharamani', item: 'MacBook Pro', x: 180, y: 335, color: '#10b981' },
                            { id: 'p11111111111111111111111', label: 'Adyar', item: 'PlayStation 5', x: 240, y: 210, color: '#f59e0b' },
                            { id: 'p33333333333333333333333', label: 'Besant Nagar', item: 'Canon EOS R5', x: 325, y: 245, color: '#ef4444' },
                            { id: 'p22222222222222222222222', label: 'Alwarpet', item: 'Mavic Air Combo', x: 160, y: 110, color: '#a855f7' }
                          ].map(pin => {
                            return (
                              <g 
                                key={pin.id} 
                                className="cursor-pointer group"
                                onClick={() => {
                                  const matched = products.find(p => p._id === pin.id);
                                  if (matched) {
                                    setSelectedProduct(matched);
                                    setShowMap(false);
                                    triggerAlert(`Focused on ${matched.title} in ${pin.label}`, 'success');
                                  }
                                }}
                              >
                                {/* Pulse Ring */}
                                <circle cx={pin.x} cy={pin.y} r="12" fill="none" stroke={pin.color} strokeWidth="1.5" className="animate-ping" style={{ transformOrigin: `${pin.x}px ${pin.y}px`, animationDuration: '3s' }} opacity="0.5" />
                                
                                {/* Outer Core */}
                                <circle cx={pin.x} cy={pin.y} r="6" fill={pin.color} opacity="0.3" />
                                
                                {/* Inner Core Pin */}
                                <circle cx={pin.x} cy={pin.y} r="4" fill={pin.color} stroke="#ffffff" strokeWidth="1" filter="url(#glow)" />
                                
                                {/* floating labels */}
                                <rect x={pin.x - 35} y={pin.y - 28} width="70" height="16" rx="4" fill="#111318" stroke={pin.color} strokeWidth="1" strokeOpacity="0.4" />
                                <text x={pin.x} y={pin.y - 17} textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">{pin.label}</text>
                              </g>
                            );
                          })}
                        </svg>
                        
                        {/* Floating map controls instruction */}
                        <div className="absolute bottom-3 left-3 right-3 bg-brand-dark/95 backdrop-blur-md p-2 rounded-xl border border-white/5 text-[9px] text-gray-400 text-center select-none">
                          📍 Tap any coordinate pin node to explore listing details instantly!
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ========================================== */}
                  {/* PREMIUM SEARCH EXPERIENCE                  */}
                  {/* ========================================== */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-neon/20 to-brand-purple/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative flex items-center glass-input rounded-[20px] p-1 shadow-lg overflow-hidden">
                      <div className="pl-4 pr-2 text-brand-neon">
                        <Search className="w-5 h-5 animate-pulse" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Search cameras, VR, drones, scooters..." 
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full py-3.5 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none font-medium"
                      />
                      <button className="pr-4 pl-2 text-gray-500 hover:text-brand-purple transition-colors">
                        <Sliders className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* ========================================== */}
                  {/* PREMIUM CATEGORY 3D CARDS                  */}
                  {/* ========================================== */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center px-1">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest font-heading">Explore Categories</label>
                      {selectedCategory && (
                        <button onClick={() => setSelectedCategory('')} className="text-[10px] font-black text-brand-rose uppercase tracking-wider hover:text-white transition-colors">Reset Filter</button>
                      )}
                    </div>
                    
                    <div className="flex space-x-3 overflow-x-auto pb-4 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                      {CATEGORIES.slice(0, 8).map((cat, i) => (
                        <motion.button
                          key={cat.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
                          whileHover={{ scale: 1.05, y: -5 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedCategory(cat.name === selectedCategory ? '' : cat.name)}
                          className={`snap-center shrink-0 w-28 h-32 rounded-3xl flex flex-col items-center justify-center space-y-2 transition-all duration-300 ${
                            selectedCategory === cat.name
                              ? 'bg-gradient-to-br from-brand-neon/20 to-brand-purple/20 border-brand-neon shadow-[0_0_20px_rgba(0,229,160,0.3)] border-2'
                              : 'card-aurora hover:bg-white/5 border border-white/5'
                          }`}
                        >
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-1 ${selectedCategory === cat.name ? 'bg-brand-neon/20' : 'bg-black/30'}`}>
                            {cat.icon}
                          </div>
                          <span className={`text-[11px] font-bold tracking-wide ${selectedCategory === cat.name ? 'text-brand-neon' : 'text-gray-300'}`}>{cat.name}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* AI Trust protection warning badge */}
                  <div className="bg-gradient-to-r from-emerald-950/40 to-cyan-950/40 border border-brand-verify/20 p-3.5 rounded-2xl flex items-center space-x-3 select-none">
                    <Shield className="w-5 h-5 text-brand-neon shrink-0 animate-pulse-glow" />
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-white flex items-center space-x-1">
                        <span>Safe Escrow Shield Active</span>
                      </h4>
                      <p className="text-[10px] text-gray-400 leading-relaxed">
                        Funds locked in app escrow wallet. Released to lender only after safe product returns.
                      </p>
                    </div>
                  </div>

                  {/* Hyperlocal listings display */}
                  <div className="space-y-3 pb-8">
                    {filteredProducts.length === 0 ? (
                      <div className="card-aurora p-10 rounded-[32px] text-center border border-white/5 flex flex-col items-center justify-center space-y-5 min-h-[300px]">
                        <div className="relative w-24 h-24 flex items-center justify-center">
                          <div className="absolute inset-0 border-2 border-brand-neon/20 rounded-full animate-ping"></div>
                          <div className="absolute inset-2 border-2 border-brand-neon/40 rounded-full animate-pulse"></div>
                          <div className="w-12 h-12 bg-gradient-electric rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,229,160,0.5)] z-10">
                            <MapPin className="w-5 h-5 text-brand-dark" />
                          </div>
                        </div>
                        <div className="space-y-1 max-w-xs">
                          <h3 className="text-lg font-black text-white tracking-tight">No listings nearby</h3>
                          <p className="text-xs text-gray-400 font-medium leading-relaxed">We couldn't find any items matching your criteria in the active radar range.</p>
                        </div>
                        <button onClick={() => { setSearchQuery(''); setSelectedCategory(null); }} className="px-5 py-2.5 rounded-xl glass-aurora text-xs font-black uppercase tracking-widest text-brand-neon border border-brand-neon/30 hover:bg-brand-neon/10 transition-colors">
                          Clear Filters
                        </button>
                      </div>
                    ) : (
                      !searchQuery && !selectedCategory ? (
                        <div className="space-y-8">
                          {/* Featured Listings */}
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-brand-gold uppercase tracking-widest flex items-center gap-1.5"><Star className="w-3.5 h-3.5 fill-brand-gold" /> Featured Listings</label>
                            <div className="flex overflow-x-auto gap-4 pb-2 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                              {filteredProducts.slice(0, 4).map(prod => <ProductCard key={prod._id} prod={prod} isHorizontal />)}
                            </div>
                          </div>

                          {/* Trending Rentals */}
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-brand-rose uppercase tracking-widest flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5" /> Trending Rentals</label>
                            <div className="flex overflow-x-auto gap-4 pb-2 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                              {filteredProducts.slice(4, 8).map(prod => <ProductCard key={prod._id} prod={prod} isHorizontal />)}
                            </div>
                          </div>

                          {/* Nearby Products */}
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-brand-sky uppercase tracking-widest flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Nearby Products</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                              {filteredProducts.slice(8, 20).map(prod => <ProductCard key={prod._id} prod={prod} />)}
                            </div>
                          </div>
                          
                          {/* Recommended Products */}
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-brand-purple uppercase tracking-widest flex items-center gap-1.5"><Award className="w-3.5 h-3.5" /> Recommended For You</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                              {filteredProducts.slice(20).map(prod => <ProductCard key={prod._id} prod={prod} />)}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Search Results ({filteredProducts.length})</label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {filteredProducts.map(prod => <ProductCard key={prod._id} prod={prod} />)}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* ========================================== */}
              {/* SCREEN: DETAILED PRODUCT PAGE VIEW         */}
              {/* ========================================== */}
              {/* Product Detail Modal */}
                {selectedProduct && !bookingWizard && (
                  <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[60] flex md:items-center md:justify-center animate-fade-in">
                    <div className="bg-[#030308] w-full h-full md:h-[90vh] md:max-w-4xl md:rounded-[40px] md:border border-white/10 flex flex-col justify-between md:shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden relative">
                      
                      {/* Close & Action Buttons */}
                      <div className="flex justify-between items-center z-10 absolute top-0 right-0 left-0 p-6 md:p-8 pointer-events-none">
                        <button onClick={() => setSelectedProduct(null)} className="w-12 h-12 glass rounded-full flex justify-center items-center pointer-events-auto hover:bg-white/10 transition-colors border border-white/10 shadow-lg">
                          <ChevronRight className="w-6 h-6 text-white rotate-180" />
                        </button>
                        <div className="flex space-x-3 pointer-events-auto">
                          <button onClick={() => triggerAlert('Share link copied to clipboard!', 'success')} className="w-12 h-12 glass rounded-full flex justify-center items-center hover:bg-white/10 transition-colors border border-white/10 shadow-lg">
                            <Share2 className="w-5 h-5 text-white" />
                          </button>
                          <button onClick={() => toggleWishlist(selectedProduct._id)} className="w-12 h-12 glass rounded-full flex justify-center items-center hover:bg-white/10 transition-colors border border-white/10 shadow-lg group">
                            <Heart className={`w-5 h-5 transition-all group-hover:scale-110 ${wishlist.includes(selectedProduct._id) ? 'fill-brand-rose text-brand-rose' : 'text-white'}`} />
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto overflow-x-hidden p-0 pb-32">
                        {/* Huge Parallax-style Image */}
                        <div className="h-[50vh] md:h-[60vh] bg-black relative">
                          <img src={selectedProduct.images[0]} alt={selectedProduct.title} className="w-full h-full object-cover opacity-90" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#030308] via-transparent to-black/30"></div>
                        </div>

                        {/* Content Body */}
                        <div className="px-6 md:px-12 -mt-20 relative z-10 space-y-8">
                          {/* Title & Price Header */}
                          <div className="space-y-4">
                            <div className="flex justify-between items-start gap-4">
                              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight">{selectedProduct.title}</h2>
                              <div className="text-right shrink-0">
                                <p className="text-3xl md:text-4xl font-black text-gradient-electric">₹{selectedProduct.pricePerDay}</p>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Per Day</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="glass px-3 py-1.5 rounded-lg text-xs font-bold text-white border border-white/10 uppercase tracking-widest">{selectedProduct.category}</span>
                              <div className="flex items-center space-x-1 bg-brand-gold/10 px-3 py-1.5 rounded-lg border border-brand-gold/20">
                                <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
                                <span className="text-xs text-brand-gold font-bold">{selectedProduct.averageRating || '4.8'}</span>
                              </div>
                              <span className="text-xs text-gray-500 font-bold underline cursor-pointer">Read 128 Reviews</span>
                            </div>
                          </div>

                          {/* Premium Info Blocks */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* AI Condition Block */}
                            <div className="card-aurora p-6 rounded-3xl border border-white/5 space-y-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-brand-verify/10 flex items-center justify-center border border-brand-verify/20 shadow-[0_0_15px_rgba(0,229,160,0.2)]">
                                  <svg className="w-5 h-5 text-brand-verify" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <div>
                                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">AI Scan Result</h4>
                                  <p className="text-lg font-black text-white">{selectedProduct.conditionScore}% Condition</p>
                                </div>
                              </div>
                              <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden border border-white/5">
                                <div className="bg-brand-verify h-full rounded-full shadow-[0_0_10px_rgba(0,229,160,0.5)]" style={{ width: `${selectedProduct.conditionScore}%` }}></div>
                              </div>
                            </div>

                            {/* Trust Block */}
                            <div className="card-aurora p-6 rounded-3xl border border-white/5 space-y-3">
                              <div className="flex items-center gap-3">
                                <img src={selectedProduct.ownerId ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80" : "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"} alt="Owner" className="w-12 h-12 rounded-full border-2 border-brand-neon shadow-[0_0_15px_rgba(0,229,160,0.3)] object-cover" />
                                <div>
                                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">Lender <CheckCircle className="w-3 h-3 text-brand-verify" /></h4>
                                  <p className="text-lg font-black text-white">Top Rated</p>
                                </div>
                              </div>
                              <p className="text-xs text-brand-neon font-bold flex items-center gap-1">
                                <Shield className="w-3 h-3" /> Identity verified via Govt ID
                              </p>
                            </div>
                          </div>

                          {/* Description & Terms */}
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-sm font-bold text-white mb-3 uppercase tracking-widest">About this rental</h3>
                              <p className="text-[13px] text-gray-400 leading-relaxed font-medium">{selectedProduct.description}</p>
                            </div>

                            {/* Escrow payout rules warnings */}
                            <div className="bg-gradient-to-r from-brand-dark to-[#030308] p-5 rounded-3xl border border-white/5 space-y-2 relative overflow-hidden">
                              <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brand-neon/10 to-transparent pointer-events-none"></div>
                              <h3 className="text-sm font-black text-white flex items-center space-x-2">
                                <Lock className="w-4 h-4 text-brand-neon" />
                                <span>Escrow Guarantee Protected</span>
                              </h3>
                              <p className="text-xs text-gray-400 leading-relaxed max-w-xl">
                                Your <strong className="text-white">₹{selectedProduct.depositAmount}</strong> deposit remains in a secure sandbox ledger and will not be released to the lender until you safely complete the return.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="p-4 md:p-6 bg-gradient-to-t from-[#050608] to-transparent sticky bottom-0 z-20">
                        <button 
                          onClick={() => {
                            if (!currentUser) return triggerAlert('Please login to rent products.', 'error');
                            setBookingWizard(selectedProduct);
                          }}
                          className="w-full py-4 bg-gradient-aurora text-[#060612] rounded-2xl font-black text-sm tracking-widest uppercase shadow-[0_15px_30px_-10px_rgba(0,229,160,0.5)] transition-all hover:scale-[1.02]"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
              )}

              {/* ========================================== */}
              {/* WIZARD: ESCROW BOOKING flow (STAMP SIGN)   */}
              {/* ========================================== */}
              {bookingWizard && (
                <div className="space-y-4 animate-fade-in">
                  <button 
                    onClick={() => setBookingWizard(null)} 
                    className="text-xs text-gray-400 flex items-center space-x-1 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" /> <span>Cancel</span>
                  </button>

                  <div className="bg-brand-card p-5 rounded-3xl border border-white/5 space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">Secure Escrow Checkout</h3>
                      <p className="text-xs text-brand-neon">Renting from Arjun Kumar (Besant Nagar)</p>
                    </div>

                    <div className="space-y-3 bg-brand-input p-3.5 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">Rental duration (days):</span>
                        <div className="flex items-center space-x-2">
                          <button onClick={() => setSelectedDays(prev => Math.max(1, prev - 1))} className="px-2 py-0.5 bg-black rounded-lg text-white font-bold">-</button>
                          <span className="font-extrabold text-brand-neon text-sm">{selectedDays}</span>
                          <button onClick={() => setSelectedDays(prev => prev + 1)} className="px-2 py-0.5 bg-black rounded-lg text-white font-bold">+</button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">Total Rental Cost:</span>
                        <span className="font-extrabold text-white">₹{bookingWizard.pricePerDay * selectedDays}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">Escrow Security Deposit:</span>
                        <span className="font-extrabold text-white">₹{bookingWizard.depositAmount}</span>
                      </div>
                      <div className="border-t border-white/5 my-2 pt-2 flex justify-between items-center text-sm font-extrabold">
                        <span className="text-brand-neon">Total Escrow Hold:</span>
                        <span className="text-brand-neon">₹{bookingWizard.pricePerDay * selectedDays + bookingWizard.depositAmount}</span>
                      </div>
                    </div>

                    {/* Electronic signatures board */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Digital Handover Sign-off Agreement</label>
                      <div className="bg-brand-input p-4 rounded-2xl border border-white/5 space-y-3">
                        <p className="text-[10px] text-gray-400 leading-relaxed italic">
                          "I agree to pick up the item at the specified coordinates, use it without damage, and accept escrow rules in case of structural damage reports."
                        </p>
                        <input
                          type="text"
                          placeholder="Type your full name to sign digitally"
                          value={signedName}
                          onChange={e => setSignedName(e.target.value)}
                          className="w-full p-3 rounded-xl bg-black border border-white/5 text-xs text-white focus:outline-none focus:border-brand-neon"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => setShowCheckoutModal(true)}
                      disabled={!signedName}
                      className="w-full py-4 bg-brand-verify hover:bg-brand-verify/90 text-white rounded-3xl font-extrabold text-sm tracking-wide transition-all flex justify-center items-center space-x-2 shadow-lg disabled:opacity-50"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Proceed to Escrow Checkout</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 2: LIVE SECURE CHAT                    */}
              {/* ========================================== */}
              {currentTab === 'chat' && (
                <div className="space-y-4 animate-fade-in flex flex-col h-full overflow-hidden">
                  <h3 className="text-lg font-bold text-white">Safe Chat moderated</h3>
                  <p className="text-[10px] text-gray-500 mt-1">Phone numbers & external details are hidden before active bookings to prevent off-platform scams.</p>

                  {/* Active Chats queue */}
                  <div className="space-y-3">
                    <div 
                      onClick={() => {
                        triggerAlert('Loaded chat with Priya Sharma. Masking algorithm loaded.', 'success');
                        setCurrentChatRoom({
                          _id: 'chat1111111111111111111111',
                          recipient: { fullName: 'Priya Sharma', trustScore: 880, profilePhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80', isVerified: true },
                          messages: [
                            { senderId: 'u22222222222222222222222', messageText: 'Hey! The drone is charged and ready. Keep your government ID and OTP handy.', createdAt: new Date() }
                          ]
                        });
                      }}
                      className="bg-brand-card p-4 rounded-3xl border border-white/5 flex justify-between items-center hover:border-brand-neon/20 cursor-pointer transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-neutral-800 overflow-hidden">
                          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80" alt="avatar" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white flex items-center space-x-1">
                            <span>Priya Sharma</span>
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                          </h4>
                          <p className="text-[10px] text-gray-400 mt-0.5 truncate max-w-[200px]">The drone is charged and ready...</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    </div>
                  </div>

                  {/* Detailed chat room */}
                  {currentChatRoom && (
                    <div className="fixed inset-x-0 bottom-0 top-0 bg-[#050608] z-[60] flex flex-col justify-between p-4 md:max-w-[430px] md:mx-auto">
                      <div className="flex justify-between items-center py-2 border-b border-white/5">
                        <button onClick={() => setCurrentChatRoom(null)} className="text-xs text-gray-400">Back</button>
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-full bg-neutral-800 overflow-hidden">
                            <img src={currentChatRoom.recipient.profilePhoto} alt="recipient avatar" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white">{currentChatRoom.recipient.fullName}</h4>
                            <p className="text-[8px] text-brand-neon font-bold">Trust Score: {currentChatRoom.recipient.trustScore}</p>
                          </div>
                        </div>
                        <Shield className="w-4 h-4 text-brand-neon" />
                      </div>

                      <div className="flex-1 overflow-y-auto py-4 space-y-3.5">
                        {/* Auto Warning moderation message */}
                        <div className="bg-red-950/30 border border-red-500/50 p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center animate-pulse">
                          <AlertTriangle className="w-8 h-8 text-red-500" />
                          <h4 className="text-xs font-black text-red-400 uppercase tracking-widest">AI Scam Filter Active</h4>
                          <p className="text-[10px] text-red-200/80 font-bold leading-relaxed">
                            Do NOT pay outside the app. Sharing phone numbers or executing bank transfers will void your <span className="text-brand-neon underline">Escrow Protection</span> and result in an instant ban.
                          </p>
                        </div>

                        {currentChatRoom.messages.map((msg, index) => (
                          <div 
                            key={index}
                            className={`flex ${msg.senderId === currentUser?._id ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`p-3 rounded-2xl max-w-[260px] text-xs leading-relaxed ${
                              msg.senderId === currentUser?._id 
                                ? 'bg-brand-accent text-white rounded-br-none' 
                                : 'bg-brand-card text-gray-200 rounded-bl-none border border-white/5'
                            }`}>
                              {msg.messageText}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center space-x-2 pt-2 border-t border-white/5">
                        <input
                          id="chatInput"
                          type="text"
                          placeholder="Type secure message..."
                          className="flex-1 p-3 rounded-xl bg-brand-input border border-white/5 text-xs text-white focus:outline-none"
                          onKeyDown={async e => {
                            if (e.key === 'Enter' && e.target.value) {
                              const text = e.target.value;
                              e.target.value = '';
                              
                              // Check word filters
                              const scamKeywords = ['pay cash', 'offline pay', 'outside app', 'deal direct', 'phonepe', 'gpay'];
                              let flagged = false;
                              for (let w of scamKeywords) {
                                if (text.toLowerCase().includes(w)) flagged = true;
                              }

                              const newMsg = { senderId: currentUser._id, messageText: text };
                              setCurrentChatRoom(prev => ({
                                ...prev,
                                messages: [...prev.messages, newMsg]
                              }));

                              if (flagged) {
                                triggerAlert('WARNING: System flagged scam transaction keywords. Incident recorded.', 'error');
                              }
                            }
                          }}
                        />
                        <button onClick={() => {
                          const input = document.getElementById('chatInput');
                          if (input && input.value) {
                            const text = input.value;
                            input.value = '';
                            const newMsg = { senderId: currentUser._id, messageText: text };
                            setCurrentChatRoom(prev => ({ ...prev, messages: [...prev.messages, newMsg] }));
                          }
                        }} className="p-3 bg-brand-accent text-white rounded-xl">
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* ========================================== */}
              {/* TAB 3: ADD PRODUCT WIZARD (VERIFICATION)   */}
              {/* ========================================== */}
              {currentTab === 'add' && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <h3 className="text-lg font-bold text-white">Add New Product</h3>
                    <p className="text-xs text-brand-neon">Strict anti-fraud physical verification workflow.</p>
                  </div>

                  {!currentUser.isVerified ? (
                    <div className="bg-brand-card p-6 rounded-3xl border border-white/5 text-center space-y-4">
                      <AlertTriangle className="w-12 h-12 text-brand-gold mx-auto animate-pulse" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Government KYC Required</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          To establish neighborhood safety, all lenders must verify a government ID (PAN Card, Aadhaar Card, Passport) before listing.
                        </p>
                      </div>
                      <button
                        onClick={() => { setCurrentTab('profile'); }}
                        className="py-3 px-6 bg-brand-accent text-white rounded-3xl font-bold text-xs"
                      >
                        Submit KYC Now
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleAddProductSubmit} className="space-y-4 pb-6">
                      
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Product Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sony PlayStation 5 Bundle"
                          value={addProductForm.title}
                          onChange={e => setAddProductForm(prev => ({ ...prev, title: e.target.value }))}
                          className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Description</label>
                        <textarea
                          required
                          placeholder="Provide details about condition, wear, and included accessories..."
                          value={addProductForm.description}
                          onChange={e => setAddProductForm(prev => ({ ...prev, description: e.target.value }))}
                          className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white h-24"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Daily Rate (₹)</label>
                          <input
                            type="number"
                            required
                            placeholder="400"
                            value={addProductForm.pricePerDay}
                            onChange={e => setAddProductForm(prev => ({ ...prev, pricePerDay: e.target.value }))}
                            className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Escrow Deposit (₹)</label>
                          <input
                            type="number"
                            required
                            placeholder="5000"
                            value={addProductForm.depositAmount}
                            onChange={e => setAddProductForm(prev => ({ ...prev, depositAmount: e.target.value }))}
                            className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white"
                          />
                        </div>
                      </div>

                      {/* Video Verification code generator box */}
                      <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Continuous 360° Video Upload (Mandatory)</label>
                        
                        {!addProductForm.verificationCode ? (
                          <button
                            type="button"
                            onClick={handleRequestVerificationCode}
                            className="w-full py-3 bg-brand-accent/20 border border-brand-accent/40 text-brand-neon rounded-2xl text-xs font-semibold"
                          >
                            Generate Verification Code
                          </button>
                        ) : (
                          <div className="space-y-2.5">
                            <div className="flex justify-between items-center p-3.5 bg-black rounded-2xl border border-brand-neon/30 select-none">
                              <span className="text-[10px] text-gray-400">Speak & Show in Video:</span>
                              <span className="text-sm font-extrabold text-brand-neon font-mono select-all tracking-wider">{addProductForm.verificationCode}</span>
                            </div>
                            <p className="text-[9px] text-gray-400 leading-relaxed italic">
                              "Upload a 30-60 second video showing this code alongside your face and product to prevent fake internet listings."
                            </p>
                            
                            <div className="flex space-x-2">
                              <input 
                                type="text"
                                placeholder="Paste Continuous Video URL (Mock)"
                                value={addProductForm.verificationVideo}
                                onChange={e => setAddProductForm(prev => ({ ...prev, verificationVideo: e.target.value }))}
                                className="flex-1 p-3 rounded-xl bg-brand-input border border-white/5 text-xs text-white"
                              />
                              <button 
                                type="button"
                                onClick={() => setAddProductForm(prev => ({ ...prev, verificationVideo: 'http://assets.mixkit.co/mock_verification_video' }))}
                                className="px-3 bg-brand-accent text-white rounded-xl text-[10px] font-bold"
                              >
                                Mock Attach
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* OCR capture barcodes */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">Barcodes / IMEI / Serial Numbers (OCR Scans)</label>
                        <input
                          type="text"
                          placeholder="e.g. Serial Number on bottom plate"
                          value={addProductForm.serialNumber}
                          onChange={e => setAddProductForm(prev => ({ ...prev, serialNumber: e.target.value }))}
                          className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white"
                        />
                      </div>

                      {/* Multi-step AI animation overlays */}
                      {isUploadingListing && (
                        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col justify-center items-center space-y-4">
                          <RefreshCw className="w-10 h-10 text-brand-neon animate-spin" />
                          <div className="text-center space-y-1">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">AI Listing Analysis Active</h4>
                            <p className="text-xs text-brand-neon font-mono">
                              {scanningStatus === 'video' ? 'Checking continuous timestamps & face consistency...' :
                               scanningStatus === 'ocr' ? 'Reading serial number plate via OCR...' :
                               'Evaluating condition score & scanning duplicate internet photos...'}
                            </p>
                          </div>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full py-4 bg-brand-verify hover:bg-brand-verify/90 text-white rounded-3xl font-extrabold text-sm tracking-wide transition-all shadow-lg glow-btn"
                      >
                        Publish Listing
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* ========================================== */}
              {/* TAB 4: RENTER DASHBOARD & HANDOVERS        */}
              {/* ========================================== */}
              {currentTab === 'renter' && (
                <div className="space-y-4 animate-fade-in pb-10">
                  <div>
                    <h3 className="text-lg font-bold text-white">{t('lending')}</h3>
                    <p className="text-xs text-brand-neon">{t('analyticsOverview')}</p>
                  </div>

                  {/* Active wallets summary */}
                  <div className="bg-brand-card p-4 rounded-3xl border border-white/5 flex justify-between items-center shadow-lg">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">{t('walletBalance')}</label>
                      <p className="text-2xl font-black text-brand-neon">₹{currentUser?.walletBalance || 0}</p>
                    </div>
                    <button
                      onClick={() => {
                        if (currentUser?.walletBalance > 0) {
                          const amount = currentUser.walletBalance;
                          setCurrentUser(prev => ({ ...prev, walletBalance: 0 }));
                          triggerAlert(`Simulated payout of ₹${amount} routed successfully to your bank account!`, 'success');
                        } else {
                          triggerAlert('Your wallet balance is currently empty.', 'error');
                        }
                      }}
                      className="px-4 py-2 bg-brand-accent hover:bg-brand-accent/90 text-white text-xs font-bold rounded-2xl shadow-md transition-all glow-btn"
                    >
                      {t('withdraw')}
                    </button>
                  </div>

                  {/* SVG Monthly Earnings Bar Chart */}
                  <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Monthly Earnings (₹)</label>
                      <span className="text-[10px] font-bold text-brand-verify flex items-center space-x-0.5">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+24.5% MoM</span>
                      </span>
                    </div>
                    <div className="h-32 w-full flex items-end justify-between px-2 pt-4">
                      <div className="flex flex-col items-center space-y-2 flex-1">
                        <span className="text-[8px] text-gray-500">Jan</span>
                        <div className="w-5 bg-brand-input hover:bg-white/10 rounded-t-md h-[20px] transition-all relative group">
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹400</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2 flex-1">
                        <span className="text-[8px] text-gray-500">Feb</span>
                        <div className="w-5 bg-brand-input hover:bg-white/10 rounded-t-md h-[40px] transition-all relative group">
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹1,200</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2 flex-1">
                        <span className="text-[8px] text-gray-500">Mar</span>
                        <div className="w-5 bg-brand-accent/40 hover:bg-brand-accent/60 rounded-t-md h-[60px] transition-all relative group">
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹2,400</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2 flex-1">
                        <span className="text-[8px] text-gray-500">Apr</span>
                        <div className="w-5 bg-brand-accent/70 hover:bg-brand-accent/90 rounded-t-md h-[80px] transition-all relative group">
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹3,800</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2 flex-1">
                        <span className="text-[8px] text-brand-neon font-bold">May</span>
                        <div className="w-5 bg-brand-neon rounded-t-md h-[100px] transition-all shadow-[0_0_10px_rgba(0,210,255,0.4)] relative group">
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹5,600</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pending Bookings Panel */}
                  <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">{t('pendingBookings')}</label>
                    <div className="bg-brand-input p-3.5 rounded-2xl border border-white/5 space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-full overflow-hidden bg-neutral-800 shrink-0">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80" alt="Priya" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white flex items-center space-x-1">
                              <span>Priya Sharma</span>
                              <span className="bg-brand-verify/10 text-brand-verify border border-brand-verify/20 text-[7px] px-1 py-0.5 rounded font-bold uppercase">Trust 880</span>
                            </h4>
                            <p className="text-[9px] text-gray-400 mt-0.5">Wants: Decathlon Hybrid Cycle (3 days)</p>
                          </div>
                        </div>
                        <span className="text-[8px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded font-bold uppercase">Pending</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                        <button
                          onClick={() => {
                            const mockB = {
                              _id: 'mock_b_' + Math.random().toString(36).substring(2, 9),
                              productId: 'p44444444444444444444444',
                              customerId: 'u22222222222222222222222',
                              renterId: currentUser._id,
                              startDate: new Date(),
                              endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                              deliveryOption: 'Pickup',
                              totalCost: 360,
                              depositHeld: 1500,
                              status: 'Paid',
                              product: { title: 'Decathlon Riverside 120 Cycle', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80', pricePerDay: 120 },
                              pickupHandover: { otp: Math.floor(100000 + Math.random() * 900000).toString(), qrCode: 'mock_qr_pickup' },
                              createdAt: new Date()
                            };
                            setBookings(prev => [mockB, ...prev]);
                            triggerAlert('Booking request accepted! Waiting for customer pickup handover OTP.', 'success');
                          }}
                          className="py-2 bg-brand-verify hover:bg-brand-verify/90 text-white rounded-xl text-[10px] font-bold transition-all"
                        >
                          {t('acceptBtn')}
                        </button>
                        <button
                          onClick={() => triggerAlert('Booking request rejected.', 'warning')}
                          className="py-2 bg-brand-input border border-white/5 hover:border-white/10 text-gray-400 rounded-xl text-[10px] font-bold transition-all"
                        >
                          {t('rejectBtn')}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Active Listings Manager */}
                  <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">{t('listedProducts')}</label>
                    <div className="space-y-2">
                      {products.filter(p => p.ownerId === currentUser?._id || p.ownerId === 'u11111111111111111111111').map(p => (
                        <div key={p._id} className="bg-brand-input p-3 rounded-2xl border border-white/5 flex justify-between items-center">
                          <div className="flex items-center space-x-2.5 truncate">
                            <img src={p.images[0]} alt={p.title} className="w-8 h-8 rounded-lg object-cover bg-neutral-900" />
                            <div className="truncate">
                              <h4 className="text-xs font-bold text-white truncate max-w-[150px]">{p.title}</h4>
                              <p className="text-[9px] text-brand-neon font-bold">₹{p.pricePerDay}/day</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 shrink-0">
                            <span className="text-[8px] bg-brand-verify/10 text-brand-verify border border-brand-verify/20 px-1.5 py-0.5 rounded font-bold uppercase">Active</span>
                            <button
                              onClick={() => triggerAlert('Listing visibility paused temporarily.', 'warning')}
                              className="p-1.5 bg-black/40 hover:bg-black/60 border border-white/5 rounded-lg text-gray-400 hover:text-white"
                              title="Pause Listing"
                            >
                              <Lock className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setProducts(prev => prev.filter(prod => prod._id !== p._id));
                                triggerAlert('Listing deleted successfully.', 'success');
                              }}
                              className="p-1.5 bg-black/40 hover:bg-brand-danger/20 border border-white/5 hover:border-brand-danger/30 rounded-lg text-gray-400 hover:text-brand-danger"
                              title="Delete Listing"
                            >
                              <Trash className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bookings Tracker lists */}
                  <div className="space-y-3.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Handovers Processing ({bookings.length})</label>
                      {bookings.some(b => b.status === 'Paid' || b.status === 'Active') && (
                        <button
                          onClick={() => {
                            setScannerType('pickup');
                            setShowScanner(true);
                            triggerAlert('Camera scanner feed initiated...', 'success');
                          }}
                          className="px-2 py-1 bg-brand-neon/10 border border-brand-neon/30 text-brand-neon rounded-lg text-[9px] font-bold flex items-center space-x-1"
                        >
                          <Camera className="w-3 h-3" />
                          <span>Scan QR Handover</span>
                        </button>
                      )}
                    </div>
                    
                    {bookings.length === 0 ? (
                      <div className="bg-brand-card p-6 rounded-3xl text-center border border-white/5">
                        <p className="text-xs text-gray-400 font-semibold">No active handovers at the moment.</p>
                      </div>
                    ) : (
                      bookings.map(book => (
                        <div 
                          key={book._id}
                          className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3 shadow-md"
                        >
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-bold text-white truncate max-w-[220px]">{book.product?.title || 'Hyperlocal Product'}</h4>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full select-none ${
                              book.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                              book.status === 'Disputed' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                              book.status === 'Active' ? 'bg-brand-neon/10 text-brand-neon border border-brand-neon/20' :
                              'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                            }`}>{book.status}</span>
                          </div>

                          {/* Handover pickup sub-action */}
                          {book.status === 'Paid' && (
                            <div className="bg-brand-input p-3.5 rounded-2xl border border-brand-neon/20 space-y-3">
                              <label className="text-[9px] font-bold text-brand-neon uppercase tracking-widest flex items-center space-x-1">
                                <Shield className="w-3.5 h-3.5" />
                                <span>{t('handoverOtpCheck')}</span>
                              </label>
                              <p className="text-[10px] text-gray-300 leading-relaxed leading-normal">
                                {t('handoverOtpDesc')}
                              </p>
                              <div className="flex space-x-2">
                                <input
                                  type="text"
                                  maxLength={6}
                                  placeholder="Enter Handover OTP"
                                  id={`otp-input-${book._id}`}
                                  className="flex-1 p-3.5 rounded-xl bg-black border border-white/5 text-center text-xs text-white font-extrabold focus:outline-none focus:border-brand-neon"
                                />
                                <button
                                  onClick={() => {
                                    const val = document.getElementById(`otp-input-${book._id}`).value;
                                    handleHandoverVerify(book, val);
                                  }}
                                  className="px-4 bg-brand-verify text-white rounded-xl text-xs font-bold transition-all"
                                >
                                  Handover
                                </button>
                              </div>
                              <div className="text-center">
                                <button
                                  onClick={() => {
                                    setActiveHandoverBooking(book);
                                    setScannerType('pickup');
                                    setShowScanner(true);
                                  }}
                                  className="text-[9px] text-brand-neon font-bold underline"
                                >
                                  Or Scan Secure Handover QR Code
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Return handover sub-action */}
                          {book.status === 'Active' && (
                            <>
                              <div className="w-full bg-red-950/40 border border-red-500/50 p-3 rounded-2xl mb-3 flex items-center justify-between animate-pulse">
                                <div className="flex items-center space-x-2 text-red-500">
                                  <AlertTriangle className="w-5 h-5" />
                                  <span className="text-xs font-bold uppercase tracking-widest">Emergency SOS</span>
                                </div>
                                <button
                                  onClick={() => triggerAlert('EMERGENCY SOS TRIGGERED. Location shared with admins and emergency contacts.', 'error')}
                                  className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-black rounded-lg uppercase tracking-wider shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                                >
                                  Trigger
                                </button>
                              </div>
                              <div className="bg-brand-input p-3.5 rounded-2xl border border-brand-gold/20 space-y-3">
                              <label className="text-[9px] font-bold text-brand-gold uppercase tracking-widest flex items-center space-x-1">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{t('returnOtpCheck')}</span>
                              </label>
                              <p className="text-[10px] text-gray-300 leading-relaxed leading-normal">
                                {t('returnOtpDesc')}
                              </p>
                              
                              <div className="flex items-center space-x-2.5">
                                <input type="checkbox" id={`damage-check-${book._id}`} className="rounded border-white/10" />
                                <label htmlFor={`damage-check-${book._id}`} className="text-xs text-gray-300 font-bold">{t('damageCheckLabel')}</label>
                              </div>

                              <div className="flex space-x-2">
                                <input
                                  type="text"
                                  maxLength={6}
                                  placeholder="Enter Return OTP"
                                  id={`return-otp-input-${book._id}`}
                                  className="flex-1 p-3.5 rounded-xl bg-black border border-white/5 text-center text-xs text-white font-extrabold focus:outline-none focus:border-brand-neon"
                                />
                                <button
                                  onClick={() => {
                                    const val = document.getElementById(`return-otp-input-${book._id}`).value;
                                    const isDamaged = document.getElementById(`damage-check-${book._id}`).checked;
                                    handleReturnVerify(book, val, isDamaged, 'Cosmetic cracks on bottom case');
                                  }}
                                  className="px-4 bg-brand-gold text-black rounded-xl text-xs font-bold transition-all"
                                >
                                  Complete Return
                                </button>
                              </div>
                            </div>
                            </>
                          )}

                          <div className="flex justify-between items-center text-[10px] text-gray-500 pt-2 border-t border-white/5">
                            <span>Hold Escrow: ₹{book.totalCost + book.depositHeld}</span>
                            <span>Booking ID: {book._id.substring(0,8)}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                </div>
              )}

              {/* ========================================== */}
              {/* TAB 5: PROFILE & GOVERNMENT KYC            */}
              {/* ========================================== */}
              {currentTab === 'profile' && (
                <div className="space-y-5 animate-fade-in pb-8">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tight">Dashboard</h3>
                      <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Financial & Trust Center</p>
                    </div>
                    <button className="w-10 h-10 rounded-full glass border border-white/10 flex justify-center items-center hover:bg-white/10 transition-colors">
                      <Settings className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  {/* Trust & Profile Card */}
                  <div className="card-aurora p-5 rounded-[28px] border border-white/5 flex items-center justify-between shadow-[0_0_40px_rgba(108,92,231,0.08)]">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-16 rounded-full p-[2px] bg-gradient-to-br from-brand-neon via-brand-purple to-brand-gold">
                        <img src={currentUser?.profilePhoto || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"} alt="User" className="w-full h-full rounded-full object-cover border-2 border-brand-dark" />
                        {currentUser?.isVerified && (
                          <div className="absolute -bottom-1 -right-1 bg-[#030308] rounded-full p-0.5">
                            <CheckCircle className="w-4 h-4 text-brand-verify" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-white">{currentUser?.fullName}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Member since 2026</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-[9px] text-brand-neon font-bold uppercase tracking-widest">AI Trust Score</p>
                      <p className="text-3xl font-black text-white">{currentUser?.trustScore || 920}</p>
                    </div>
                  </div>

                  {/* Sub-tab Pill Navigation */}
                  <div className="flex bg-[#030308] p-1.5 rounded-2xl border border-white/10 shadow-inner overflow-x-auto snap-x hide-scrollbar">
                    {['wallet', 'kyc', 'wishlist', 'admin'].map((tabStr) => (
                      <button
                        key={tabStr}
                        onClick={() => {
                          if (tabStr === 'admin') setCurrentTab('admin');
                          else setProfileSubTab(tabStr);
                        }}
                        className={`snap-center flex-1 py-2.5 px-4 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all whitespace-nowrap ${
                          (tabStr === 'admin' ? false : profileSubTab === tabStr) ? 'bg-gradient-electric text-[#030308] shadow-[0_0_15px_rgba(0,229,160,0.3)]' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {tabStr === 'wallet' ? 'Finances' : tabStr === 'kyc' ? 'KYC Hub' : tabStr === 'wishlist' ? 'Vault' : 'Security'}
                      </button>
                    ))}
                  </div>

                  {/* SUBTAB 1: WALLET & LEDGER (FINTECH REDESIGN) */}
                  {profileSubTab === 'wallet' && (
                    <div className="space-y-4">
                      {/* Premium Bank Card Simulation */}
                      <div className="relative w-full h-48 rounded-[32px] overflow-hidden p-6 flex flex-col justify-between group hover-card-zoom">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-neon/20 via-brand-purple/20 to-brand-dark/90"></div>
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-neon/30 blur-[60px] rounded-full mix-blend-screen pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>
                        
                        <div className="relative flex justify-between items-start">
                          <div>
                            <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Available Balance</p>
                            <p className="text-4xl font-black text-white mt-1 drop-shadow-md">₹{currentUser?.walletBalance || 0}</p>
                          </div>
                          <Lock className="w-6 h-6 text-white/50" />
                        </div>
                        
                        <div className="relative flex justify-between items-end">
                          <div>
                            <p className="text-[9px] font-bold text-white/50 uppercase tracking-widest flex items-center gap-1"><Shield className="w-3 h-3" /> Escrow Locked</p>
                            <p className="text-lg font-bold text-white/90">₹{currentUser?.escrowBalance || 0}</p>
                          </div>
                          
                          <button
                            onClick={() => {
                              const amount = prompt("Enter amount to withdraw to bank account:", "1000");
                              if (!amount) return;
                              const amt = parseFloat(amount);
                              if (isNaN(amt) || amt <= 0) return triggerAlert('Invalid amount entered', 'error');
                              if (amt > currentUser.walletBalance) return triggerAlert('Insufficient wallet balance', 'error');
                              
                              setCurrentUser(prev => ({ ...prev, walletBalance: prev.walletBalance - amt }));
                              const txId = 'tx_' + Math.random().toString(36).substring(2, 9);
                              setLedgerLogs(prev => [
                                { id: txId, type: 'Withdrawal', ref: `TXN-BANK-${Math.floor(1000 + Math.random() * 9000)}`, amount: amt, status: 'Withdrawn', time: 'Today' },
                                ...prev
                              ]);
                              triggerAlert(`Withdrawal request of ₹${amt} approved. Funds will hit your bank account in 2 hours!`, 'success');
                            }}
                            className="px-5 py-2.5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                          >
                            Withdraw
                          </button>
                        </div>
                      </div>

                      {/* Financial Analytics Mini-Cards */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="card-aurora p-4 rounded-2xl border border-white/5 space-y-1">
                          <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Total Earned</p>
                          <p className="text-xl font-black text-brand-verify">+₹12,450</p>
                        </div>
                        <div className="card-aurora p-4 rounded-2xl border border-white/5 space-y-1">
                          <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Total Spent</p>
                          <p className="text-xl font-black text-white">-₹3,200</p>
                        </div>
                      </div>

                      {/* Ledger records logs list */}
                      <div className="glass-aurora p-5 rounded-[32px] border border-white/5 space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs font-black tracking-widest uppercase text-white">Recent Transactions</h4>
                          <span className="text-[10px] text-brand-neon font-bold cursor-pointer hover:underline">View All</span>
                        </div>
                        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                          {ledgerLogs.map(log => (
                            <div key={log.id} className="group flex justify-between items-center p-2 hover:bg-white/5 rounded-2xl transition-colors cursor-pointer">
                              <div className="flex items-center space-x-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                                    log.type === 'Hold' ? 'bg-brand-gold/10 text-brand-gold' :
                                    log.type === 'Refund' ? 'bg-emerald-500/10 text-emerald-400' :
                                    log.type === 'Payout' ? 'bg-brand-verify/10 text-brand-verify' :
                                    'bg-brand-danger/10 text-brand-danger'
                                  }`}>
                                  {log.type === 'Hold' ? <Lock className="w-4 h-4" /> : log.type === 'Withdrawal' ? <ChevronRight className="w-4 h-4 rotate-45" /> : <CheckCircle className="w-4 h-4" />}
                                </div>
                                <div>
                                  <p className="text-[11px] font-bold text-white uppercase tracking-wider">{log.type}</p>
                                  <p className="text-[9px] text-gray-500 font-mono">{log.ref} • {log.time}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className={`font-black text-sm ${log.type === 'Hold' ? 'text-brand-gold' : log.type === 'Withdrawal' ? 'text-white' : 'text-brand-verify'}`}>
                                  {log.type === 'Withdrawal' || log.type === 'Hold' ? '-' : '+'}₹{log.amount}
                                </p>
                                <span className="text-[8px] font-bold text-gray-500 uppercase">{log.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SUBTAB 2: KYC HUB */}
                  {profileSubTab === 'kyc' && (
                    <div className="bg-brand-card p-5 rounded-3xl border border-white/5 space-y-4">
                      <h4 className="text-xs font-extrabold tracking-wider uppercase text-white">{t('governmentKyc')}</h4>

                      {currentUser?.isVerified ? (
                        <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/20 text-center space-y-2 select-none">
                          <CheckCircle className="w-7 h-7 text-brand-verify mx-auto animate-pulse" />
                          <h5 className="text-xs font-bold text-white">{t('verifiedBadgeDesc')}</h5>
                          <p className="text-[10px] text-gray-400 leading-relaxed">{t('idVaultDesc')}</p>
                        </div>
                      ) : (
                        <form onSubmit={handleKYCSubmit} className="space-y-3.5">
                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">{t('documentType')}</label>
                            <select
                              value={kycForm.documentType}
                              onChange={e => setKycForm(prev => ({ ...prev, documentType: e.target.value }))}
                              className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white"
                            >
                              <option>Aadhaar Card</option>
                              <option>PAN Card</option>
                              <option>Driving License</option>
                              <option>Passport</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">{t('documentNumber')}</label>
                            <input
                              type="text"
                              required
                              placeholder="Enter ID Number"
                              value={kycForm.documentNumber}
                              onChange={e => setKycForm(prev => ({ ...prev, documentNumber: e.target.value }))}
                              className="w-full p-3.5 rounded-2xl bg-brand-input border border-white/5 text-xs text-white"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => triggerAlert('Front side document successfully snapped!', 'success')}
                              className="p-3.5 bg-brand-input hover:bg-brand-input/90 rounded-2xl border border-white/5 flex flex-col items-center space-y-1 text-gray-400"
                            >
                              <Camera className="w-4 h-4 text-brand-neon" />
                              <span className="text-[9px] font-bold">{t('snapFront')}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => triggerAlert('Selfie snapshot complete!', 'success')}
                              className="p-3.5 bg-brand-input hover:bg-brand-input/90 rounded-2xl border border-white/5 flex flex-col items-center space-y-1 text-gray-400"
                            >
                              <User className="w-4 h-4 text-brand-neon" />
                              <span className="text-[9px] font-bold">{t('snapSelfie')}</span>
                            </button>
                          </div>

                          {kycVerifyStatus === 'matching' && (
                            <div className="p-3 bg-brand-dark rounded-2xl border border-brand-neon/30 flex items-center justify-center space-x-2 select-none animate-pulse">
                              <RefreshCw className="w-4 h-4 text-brand-neon animate-spin" />
                              <span className="text-[10px] text-brand-neon font-mono">Running Face-Matching AI calculations...</span>
                            </div>
                          )}

                          <button
                            type="submit"
                            className="w-full py-4 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-3xl font-extrabold text-sm tracking-wide shadow-lg"
                          >
                            {t('submitId')}
                          </button>
                        </form>
                      )}
                    </div>
                  )}

                  {/* SUBTAB 3: WISHLIST & ADDRESSES */}
                  {profileSubTab === 'wishlist' && (
                    <div className="space-y-4 animate-fade-in">
                      {/* Wishlist grid */}
                      <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                        <h4 className="text-xs font-extrabold tracking-wider uppercase text-white">{t('wishlistLabel')}</h4>
                        {wishlist.length === 0 ? (
                          <p className="text-[10px] text-gray-500 italic py-2">No saved favorites yet. Explore products to add items here.</p>
                        ) : (
                          <div className="grid grid-cols-2 gap-3">
                            {products.filter(p => wishlist.includes(p._id)).map(prod => (
                              <div
                                key={prod._id}
                                onClick={() => { setSelectedProduct(prod); setCurrentTab('home'); }}
                                className="bg-brand-input p-2 rounded-2xl border border-white/5 hover:border-brand-neon/20 transition-all cursor-pointer space-y-2"
                              >
                                <img src={prod.images[0]} alt={prod.title} className="w-full h-20 object-cover rounded-xl" />
                                <div>
                                  <h5 className="text-[10px] font-bold text-white truncate">{prod.title}</h5>
                                  <p className="text-[9px] text-brand-neon font-bold">₹{prod.pricePerDay}/day</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Saved Locations Vault */}
                      <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                        <h4 className="text-xs font-extrabold tracking-wider uppercase text-white">{t('savedAddressLabel')}</h4>
                        <div className="space-y-2">
                          {savedAddresses.map(addr => (
                            <div key={addr.id} className="bg-brand-input p-3 rounded-2xl border border-white/5 flex items-center space-x-3 text-xs">
                              <MapPin className="w-4 h-4 text-brand-neon shrink-0" />
                              <div className="space-y-0.5">
                                <span className="font-bold text-white">{addr.label}</span>
                                <p className="text-[9px] text-gray-500 leading-normal">{addr.address}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Add address form */}
                        <form onSubmit={handleAddAddress} className="space-y-2 border-t border-white/5 pt-3">
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">{t('addAddressLabel')}</span>
                          <input
                            type="text"
                            required
                            placeholder="Address label (e.g. Work, Gym)"
                            value={newAddressForm.label}
                            onChange={e => setNewAddressForm(prev => ({ ...prev, label: e.target.value }))}
                            className="w-full p-2.5 rounded-xl bg-black border border-white/5 text-[10px] text-white"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Full street address in Chennai"
                            value={newAddressForm.address}
                            onChange={e => setNewAddressForm(prev => ({ ...prev, address: e.target.value }))}
                            className="w-full p-2.5 rounded-xl bg-black border border-white/5 text-[10px] text-white"
                          />
                          <button
                            type="submit"
                            className="w-full py-2 bg-brand-neon/15 hover:bg-brand-neon/20 border border-brand-neon/30 text-brand-neon rounded-xl text-[10px] font-black uppercase tracking-wider"
                          >
                            Save Address
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Logout command */}
                  <button
                    onClick={() => {
                      setCurrentUser(null);
                      setToken(null);
                      setAppPhase('welcome');
                      triggerAlert('Logged out successfully', 'success');
                    }}
                    className="w-full py-4 bg-brand-input hover:bg-brand-input/90 border border-white/5 text-brand-danger rounded-3xl font-bold text-xs"
                  >
                    Logout Account
                  </button>
                </div>
              )}
              {/* ========================================== */}
              {/* TAB 6: ADMIN CONTROL & AUDITS COMMANDS     */}
              {/* ========================================== */}
              {currentTab === 'admin' && (
                <div className="space-y-4 animate-fade-in pb-10">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-white">Operator Console</h3>
                      <p className="text-xs text-brand-neon">Hyperlocal platform moderation tools.</p>
                    </div>
                    <Shield className="w-5 h-5 text-brand-neon animate-pulse-glow" />
                  </div>

                  {/* Revenue & Disputes statistics */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-brand-card p-3 rounded-2xl border border-white/5 space-y-1">
                      <label className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Platform Comm. (5%)</label>
                      <p className="text-lg font-black text-brand-verify">₹1,840</p>
                    </div>
                    <div className="bg-brand-card p-3 rounded-2xl border border-white/5 space-y-1">
                      <label className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Escrow Hold volume</label>
                      <p className="text-lg font-black text-brand-neon">₹17,400</p>
                    </div>
                  </div>

                  {/* Active disputes lists cases */}
                  <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Deposit Disputes Queue (1)</label>
                    
                    <div className="bg-brand-input p-3.5 rounded-2xl border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-white">Sony PS5 Case</span>
                        <span className="text-brand-danger bg-brand-danger/10 px-1.5 py-0.5 rounded-md text-[8px]">ACTIVE</span>
                      </div>
                      <p className="text-[10px] text-gray-400">
                        <strong>Reason:</strong> Renter flags structural cosmetic scratch on left face plate during return video upload.
                      </p>
                      
                      <div className="flex space-x-1 text-[8px] py-1 select-none">
                        <span className="bg-brand-dark px-2 py-1 rounded-md border border-white/5 text-gray-400">📷 Pickup: Clean</span>
                        <span className="bg-brand-dark px-2 py-1 rounded-md border border-white/5 text-gray-400">📷 Return: Scratched</span>
                      </div>

                      {/* Dispute action controls */}
                      <div className="space-y-2 border-t border-white/5 pt-2">
                        <label className="text-[8px] font-bold text-gray-500 uppercase tracking-widest block">Select Resolution Payout Command</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => triggerAlert('Refunding deposit back to Customer. Dispute resolved.', 'success')}
                            className="py-2 bg-emerald-500 text-white rounded-xl text-[10px] font-bold"
                          >
                            Refund Customer
                          </button>
                          <button
                            onClick={() => triggerAlert('Escrow deposit released to Renter. Dispute resolved.', 'success')}
                            className="py-2 bg-brand-gold text-black rounded-xl text-[10px] font-bold"
                          >
                            Payout Renter
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Real time platform audits and logs streams */}
                  <div className="bg-brand-card p-4 rounded-3xl border border-white/5 space-y-3">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Audit Logs Stream</label>
                    <div className="space-y-2 max-h-48 overflow-y-auto font-mono text-[9px] text-gray-400 leading-normal">
                      <p className="text-emerald-500">[Info] 01:28:02 - connectDB: Sandboxed local SQLite fallback initiated.</p>
                      <p className="text-brand-neon">[Info] 01:28:10 - ProductAdded: "Sony PlayStation 5" auto-approved. Condition score 96%.</p>
                      <p className="text-brand-neon">[Info] 01:28:15 - ProductAdded: "DJI Mavic Air" auto-approved. Condition score 92%.</p>
                      <p className="text-emerald-500">[Info] 01:28:20 - KYCUpload: Arjun Kumar kyc documentsApproved. Public badge awarded.</p>
                      <p className="text-amber-500">[Warning] 01:28:44 - SafeChatFlagged: Blocked offline pay keyword in room chat11111.</p>
                      <p className="text-red-500 font-bold">[Critical] 01:29:10 - EmergencySOS: Panic triggered by Vikram Singh. GPS logged.</p>
                    </div>
                  </div>

                </div>
              )}

            </main>

            {/* ========================================== */}
            {/* PREMIUM FLOATING BOTTOM NAVIGATION         */}
            {/* ========================================== */}
            <div className="md:hidden fixed bottom-4 left-4 right-4 z-50 pointer-events-none">
              <nav className="glass-aurora rounded-[32px] border border-white/10 flex justify-around items-center px-2 py-2 shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(108,92,231,0.2)] pointer-events-auto backdrop-blur-3xl">
                
                <button 
                  onClick={() => { setCurrentTab('home'); setSelectedProduct(null); setBookingWizard(null); }}
                  className={`flex flex-col items-center justify-center space-y-1 w-14 h-12 rounded-2xl transition-all duration-300 ${
                    currentTab === 'home' ? 'bg-white/10 text-brand-neon shadow-inner' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <Compass className={`w-5 h-5 transition-transform duration-300 ${currentTab === 'home' ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,229,160,0.8)]' : ''}`} />
                  <span className={`text-[8px] font-bold uppercase tracking-wider ${currentTab === 'home' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>{t('explore')}</span>
                </button>

                <button 
                  onClick={() => { setCurrentTab('chat'); }}
                  className={`flex flex-col items-center justify-center space-y-1 w-14 h-12 rounded-2xl transition-all duration-300 relative ${
                    currentTab === 'chat' ? 'bg-white/10 text-brand-neon shadow-inner' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <MessageSquare className={`w-5 h-5 transition-transform duration-300 ${currentTab === 'chat' ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,229,160,0.8)]' : ''}`} />
                  <div className="absolute top-1.5 right-3 w-2 h-2 bg-brand-rose rounded-full shadow-[0_0_5px_rgba(244,63,94,0.8)] animate-pulse"></div>
                  <span className={`text-[8px] font-bold uppercase tracking-wider ${currentTab === 'chat' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>{t('chat')}</span>
                </button>

                {/* Center Floating Action Button */}
                <button 
                  onClick={() => { setCurrentTab('add'); }}
                  className="relative -mt-8 w-14 h-14 bg-gradient-to-br from-brand-neon via-brand-purple to-brand-electric rounded-[24px] flex items-center justify-center shadow-[0_10px_25px_rgba(0,229,160,0.4)] hover:scale-105 transition-transform border-2 border-[#030308]"
                >
                  <PlusCircle className="w-6 h-6 text-[#030308]" />
                </button>

                <button 
                  onClick={() => { setCurrentTab('renter'); }}
                  className={`flex flex-col items-center justify-center space-y-1 w-14 h-12 rounded-2xl transition-all duration-300 ${
                    currentTab === 'renter' ? 'bg-white/10 text-brand-neon shadow-inner' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <Wallet className={`w-5 h-5 transition-transform duration-300 ${currentTab === 'renter' ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,229,160,0.8)]' : ''}`} />
                  <span className={`text-[8px] font-bold uppercase tracking-wider ${currentTab === 'renter' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>{t('lending')}</span>
                </button>

                <button 
                  onClick={() => { setCurrentTab('profile'); }}
                  className={`flex flex-col items-center justify-center space-y-1 w-14 h-12 rounded-2xl transition-all duration-300 ${
                    currentTab === 'profile' ? 'bg-white/10 text-brand-neon shadow-inner' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <User className={`w-5 h-5 transition-transform duration-300 ${currentTab === 'profile' ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,229,160,0.8)]' : ''}`} />
                  <span className={`text-[8px] font-bold uppercase tracking-wider ${currentTab === 'profile' ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>{t('profile')}</span>
                </button>

              </nav>
            </div>

            {/* ========================================== */}
            {/* OVERLAY Modal: HIGH-FIDELITY ESCROW CHECKOUT */}
            {/* ========================================== */}
            {showCheckoutModal && bookingWizard && (
              <div className="absolute inset-0 bg-[#0c0d12] z-50 overflow-y-auto p-5 flex flex-col space-y-4 animate-slide-up">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white">{t('checkoutEscrow')}</h3>
                    <p className="text-[10px] text-brand-neon">{bookingWizard.title} - ₹{bookingWizard.pricePerDay * selectedDays + bookingWizard.depositAmount} Hold</p>
                  </div>
                  <button 
                    onClick={() => { setShowCheckoutModal(false); setShow3dAuth(false); setEscrowHoldCertificate(null); }}
                    className="p-1.5 bg-brand-card hover:bg-white/10 text-gray-400 rounded-xl"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {!escrowHoldCertificate ? (
                  <div className="space-y-4">
                    {/* Payment Gateway Tabs */}
                    <div className="flex bg-brand-card p-1 rounded-2xl border border-white/5">
                      <button
                        onClick={() => setSelectedGateway('Stripe')}
                        className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all ${
                          selectedGateway === 'Stripe' ? 'bg-brand-verify text-white shadow-md' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Stripe (Card Escrow)
                      </button>
                      <button
                        onClick={() => setSelectedGateway('Razorpay')}
                        className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all ${
                          selectedGateway === 'Razorpay' ? 'bg-brand-verify text-white shadow-md' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Razorpay (UPI / QR)
                      </button>
                    </div>

                    {selectedGateway === 'Stripe' ? (
                      <div className="space-y-4">
                        {/* Glassmorphic Credit Card visualization */}
                        <div className="w-full h-40 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-4 flex flex-col justify-between shadow-2xl relative overflow-hidden border border-white/20 select-none">
                          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">Safe Escrow Card</span>
                            <Shield className="w-5 h-5 text-brand-neon" />
                          </div>
                          <p className="font-mono text-base font-extrabold text-white tracking-widest text-center my-2">
                            {stripeCard.cardNo || '••••  ••••  ••••  ••••'}
                          </p>
                          <div className="flex justify-between items-center text-white/80 font-mono text-[9px]">
                            <div>
                              <span className="text-[7px] text-white/50 block font-bold uppercase">Card Holder</span>
                              <span className="uppercase font-bold">{stripeCard.name || 'Your Full Name'}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[7px] text-white/50 block font-bold uppercase">Expires</span>
                              <span>{stripeCard.expiry || 'MM/YY'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Card fields input form */}
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider block">Card Holder Name</label>
                            <input
                              type="text"
                              required
                              placeholder="Card Holder Name"
                              value={stripeCard.name}
                              onChange={e => setStripeCard(prev => ({ ...prev, name: e.target.value }))}
                              className="w-full p-3 rounded-xl bg-brand-card border border-white/5 text-xs text-white focus:outline-none focus:border-brand-neon"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider block">Card Number</label>
                            <input
                              type="text"
                              required
                              placeholder="4242 4242 4242 4242"
                              maxLength={19}
                              value={stripeCard.cardNo}
                              onChange={e => setStripeCard(prev => ({ ...prev, cardNo: e.target.value }))}
                              className="w-full p-3 rounded-xl bg-brand-card border border-white/5 text-xs text-white focus:outline-none focus:border-brand-neon font-mono"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider block">Expiry</label>
                              <input
                                type="text"
                                required
                                placeholder="MM/YY"
                                maxLength={5}
                                value={stripeCard.expiry}
                                onChange={e => setStripeCard(prev => ({ ...prev, expiry: e.target.value }))}
                                className="w-full p-3 rounded-xl bg-brand-card border border-white/5 text-xs text-white focus:outline-none focus:border-brand-neon font-mono"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider block">CVV</label>
                              <input
                                type="password"
                                required
                                placeholder="•••"
                                maxLength={3}
                                value={stripeCard.cvv}
                                onChange={e => setStripeCard(prev => ({ ...prev, cvv: e.target.value }))}
                                className="w-full p-3 rounded-xl bg-brand-card border border-white/5 text-xs text-white focus:outline-none focus:border-brand-neon font-mono"
                              />
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            if (!stripeCard.name || !stripeCard.cardNo || !stripeCard.expiry || !stripeCard.cvv) {
                              return triggerAlert('Please fill in all credit card details.', 'error');
                            }
                            setIsProcessingPayment(true);
                            setTimeout(() => {
                              setIsProcessingPayment(false);
                              setShow3dAuth(true);
                            }, 1500);
                          }}
                          disabled={isProcessingPayment}
                          className="w-full py-4 bg-brand-verify hover:bg-brand-verify/90 text-white rounded-3xl font-extrabold text-sm tracking-wide shadow-lg flex justify-center items-center space-x-2"
                        >
                          {isProcessingPayment ? (
                            <>
                              <RefreshCw className="w-4 h-4 text-white animate-spin" />
                              <span>Processing Card Authorization...</span>
                            </>
                          ) : (
                            <>
                              <Lock className="w-4 h-4 text-white" />
                              <span>Authorise Stripe Hold</span>
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Razorpay UPI details and scan QR code */}
                        <div className="bg-brand-card p-4 rounded-3xl border border-white/5 flex flex-col items-center space-y-4">
                          <div className="w-32 h-32 bg-white p-2 rounded-xl flex justify-center items-center relative overflow-hidden select-none border-4 border-brand-verify">
                            <QrCode className="w-full h-full text-black" />
                            <div className="absolute inset-0 bg-brand-verify/10 flex items-center justify-center pointer-events-none">
                              <span className="text-[7px] text-brand-verify bg-black font-mono font-bold py-0.5 px-1.5 rounded-full tracking-wider uppercase scale-90">UPI Escrow</span>
                            </div>
                          </div>
                          <div className="text-center space-y-1">
                            <p className="text-xs font-bold text-white">Scan QR code using GPay, PhonePe or Paytm</p>
                            <p className="text-[9px] text-gray-500 font-mono">TXN_REF: RAZOR_ESCROW_{Math.floor(100000 + Math.random() * 900000)}</p>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider block">Or Enter UPI ID Address</label>
                          <input
                            type="text"
                            placeholder="yourname@okhdfcbank"
                            value={razorpayUpi}
                            onChange={e => setRazorpayUpi(e.target.value)}
                            className="w-full p-3 rounded-xl bg-brand-card border border-white/5 text-xs text-white focus:outline-none focus:border-brand-neon font-mono"
                          />
                        </div>

                        <button
                          onClick={() => {
                            if (!razorpayUpi && selectedGateway === 'Razorpay') {
                              return triggerAlert('Please enter your UPI ID or scan QR code.', 'error');
                            }
                            setIsProcessingPayment(true);
                            setTimeout(() => {
                              setIsProcessingPayment(false);
                              setShow3dAuth(true);
                            }, 1500);
                          }}
                          disabled={isProcessingPayment}
                          className="w-full py-4 bg-brand-verify hover:bg-brand-verify/90 text-white rounded-3xl font-extrabold text-sm tracking-wide shadow-lg flex justify-center items-center space-x-2"
                        >
                          {isProcessingPayment ? (
                            <>
                              <RefreshCw className="w-4 h-4 text-white animate-spin" />
                              <span>Awaiting Razorpay UPI Pull...</span>
                            </>
                          ) : (
                            <>
                              <Smartphone className="w-4 h-4 text-white" />
                              <span>Request Razorpay Payout Hold</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* High-fidelity escrow hold receipt certificate */
                  <div className="bg-brand-card p-5 rounded-3xl border border-white/5 space-y-4 relative overflow-hidden select-none animate-scale-up">
                    <div className="absolute right-3 top-3 opacity-10">
                      <Shield className="w-28 h-28 text-brand-neon" />
                    </div>
                    <div className="text-center space-y-1 border-b border-white/5 pb-4">
                      <div className="w-10 h-10 bg-brand-neon/10 rounded-full border border-brand-neon flex justify-center items-center text-brand-neon mx-auto">
                        <Check className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">Escrow Hold Receipt</h4>
                      <span className="text-[8px] bg-brand-verify/10 text-brand-verify border border-brand-verify/30 px-2 py-0.5 rounded-full font-bold">FUNDS SECURELY LOCKED</span>
                    </div>

                    <div className="space-y-3 font-mono text-[9px] text-gray-300">
                      <div className="flex justify-between">
                        <span className="text-gray-500">TRANSACTION ID:</span>
                        <span className="text-white font-bold">{escrowHoldCertificate.txnId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">PRODUCT ITEM:</span>
                        <span className="text-white truncate max-w-[150px]">{escrowHoldCertificate.productName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">ESCROW HOLD FOR:</span>
                        <span className="text-white">Arjun Kumar</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">RENTAL DURATION:</span>
                        <span className="text-white">{escrowHoldCertificate.days} Days</span>
                      </div>
                      <div className="flex justify-between border-t border-dashed border-white/10 pt-2 text-xs">
                        <span className="text-gray-500">TOTAL COST HELD:</span>
                        <span className="text-brand-neon font-black">₹{escrowHoldCertificate.totalCost}</span>
                      </div>
                      <div className="flex justify-between text-[8px] text-gray-500">
                        <span>INCLUDES DEPOSIT:</span>
                        <span>₹{escrowHoldCertificate.deposit}</span>
                      </div>
                    </div>

                    <div className="bg-brand-dark p-3 rounded-2xl border border-white/5 text-[8px] text-gray-400 leading-normal italic">
                      "Safe Escrow Hold shield active: funds are locked in the sandboxed trust pool and will only be disbursed to the lender upon clean product return receipt confirmation."
                    </div>

                    <button
                      onClick={() => {
                        // Finalise creating booking and transition to renters page
                        const rentalCost = bookingWizard.pricePerDay * selectedDays;
                        const depositHeld = bookingWizard.depositAmount;
                        const total = rentalCost + depositHeld;

                        const mockBooking = {
                          _id: 'mock_b_' + Math.random().toString(36).substring(2, 9),
                          productId: bookingWizard._id,
                          customerId: currentUser._id,
                          renterId: bookingWizard.ownerId,
                          startDate: new Date(),
                          endDate: new Date(Date.now() + selectedDays * 24 * 60 * 60 * 1000),
                          deliveryOption: 'Pickup',
                          totalCost: rentalCost,
                          depositHeld,
                          status: 'Paid',
                          product: { title: bookingWizard.title, image: bookingWizard.images[0], pricePerDay: bookingWizard.pricePerDay },
                          pickupHandover: { otp: Math.floor(100000 + Math.random() * 900000).toString(), qrCode: 'mock_qr_pickup' },
                          createdAt: new Date()
                        };

                        setBookings(prev => [mockBooking, ...prev]);
                        
                        // Update ledger history logs
                        const newLedgerLogs = [
                          { id: 'tx_' + Math.random().toString(36).substring(2, 9), type: 'Hold', ref: escrowHoldCertificate.txnId, amount: total, status: 'Held', time: 'Today' },
                          ...ledgerLogs
                        ];
                        setLedgerLogs(newLedgerLogs);

                        setCurrentUser(prev => ({
                          ...prev,
                          walletBalance: prev.walletBalance + total
                        }));

                        triggerAlert('Funds lock executed! Printable certificate generated. Booking is active.', 'success');
                        setShowCheckoutModal(false);
                        setEscrowHoldCertificate(null);
                        setBookingWizard(null);
                        setSelectedProduct(null);
                        setCurrentTab('renter');
                      }}
                      className="w-full py-4 bg-brand-neon hover:bg-brand-neon/90 text-black rounded-3xl font-extrabold text-xs uppercase tracking-wider shadow-lg flex justify-center items-center space-x-1"
                    >
                      <span>Proceed to Active Booking</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* 3D SECURE BANK VERIFICATION OVERLAY SCREEN */}
                {show3dAuth && (
                  <div className="absolute inset-0 bg-[#0c0d12]/95 flex justify-center items-center px-4 select-none z-50">
                    <div className="w-full max-w-[320px] bg-brand-card p-5 rounded-3xl border border-white/10 space-y-4 shadow-2xl">
                      <div className="text-center space-y-1">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">3D Secure Sandbox Bank</h4>
                        <p className="text-[9px] text-gray-500">OTP code sent to +91 ••••• ••192</p>
                      </div>

                      <div className="space-y-2">
                        <input
                          type="text"
                          placeholder="Enter 6-digit OTP (123456)"
                          value={authOtpCode}
                          onChange={e => setAuthOtpCode(e.target.value)}
                          className="w-full p-3 rounded-2xl bg-brand-input border border-white/5 text-center text-sm font-extrabold tracking-widest text-white focus:outline-none"
                        />
                        <p className="text-[8px] text-gray-500 text-center font-mono">Bypass default code: 123456</p>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => { setShow3dAuth(false); setAuthOtpCode(''); }}
                          className="flex-1 py-2.5 bg-brand-input text-gray-400 text-[10px] font-bold rounded-xl"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => {
                            if (authOtpCode !== '123456' && authOtpCode !== '') {
                              return triggerAlert('Incorrect OTP Code. Use 123456 to pass auth simulation.', 'error');
                            }
                            setShow3dAuth(false);
                            setAuthOtpCode('');
                            setEscrowHoldCertificate({
                              txnId: `TXN-ESCROW-${Math.floor(1000 + Math.random() * 9000)}`,
                              productName: bookingWizard.title,
                              days: selectedDays,
                              totalCost: bookingWizard.pricePerDay * selectedDays + bookingWizard.depositAmount,
                              deposit: bookingWizard.depositAmount
                            });
                            triggerAlert('Payment Auth Verification Approved!', 'success');
                          }}
                          className="flex-1 py-2.5 bg-brand-neon text-black text-[10px] font-black rounded-xl"
                        >
                          Verify OTP
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ========================================== */}
            {/* OVERLAY Modal: DOUBLE-SECURE HANDOVER SCANNER */}
            {/* ========================================== */}
            {showScanner && (
              <div className="absolute inset-0 bg-black z-50 p-5 flex flex-col justify-between items-center select-none animate-fade-in">
                <div className="w-full flex justify-between items-center">
                  <span className="text-xs font-black text-brand-neon uppercase tracking-wider">
                    Handover Scan: {scannerType.toUpperCase()}
                  </span>
                  <button 
                    onClick={() => setShowScanner(false)}
                    className="p-1.5 bg-brand-card hover:bg-white/10 text-gray-400 rounded-xl"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Viewfinder scanner camera layout */}
                <div className="w-64 h-64 border-2 border-white/20 rounded-[32px] relative overflow-hidden flex flex-col justify-center items-center bg-[#0c0d12]/40 shadow-inner">
                  <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-brand-neon rounded-tl-lg"></div>
                  <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-brand-neon rounded-tr-lg"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-brand-neon rounded-bl-lg"></div>
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-brand-neon rounded-br-lg"></div>

                  <div className="w-56 h-0.5 bg-brand-neon absolute top-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(0,242,254,0.8)] animate-laser"></div>

                  <Camera className="w-10 h-10 text-white/25 animate-pulse" />
                  <span className="text-[8px] text-gray-500 mt-2 tracking-widest font-mono">ALIGN QR HANDOVER CODE</span>
                </div>

                <div className="w-full text-center space-y-4">
                  <p className="text-[10px] text-gray-400 leading-normal px-6">
                    Verify P2P pickup or return coordinates. Scanner matches live geolocation timestamp codes to prevent disputes.
                  </p>

                  <button
                    onClick={() => {
                      setShowScanner(false);
                      triggerAlert(`GPS Location Matched! Handover ${scannerType} complete. Escrow safety logged.`, 'success');
                      
                      if (activeHandoverBooking) {
                        setBookings(prev => prev.map(b => {
                          if (b._id === activeHandoverBooking._id) {
                            return {
                              ...b,
                              status: scannerType === 'pickup' ? 'Ongoing' : 'Completed'
                            };
                          }
                          return b;
                        }));
                      }
                    }}
                    className="w-full py-4 bg-brand-neon hover:bg-brand-neon/90 text-black rounded-3xl font-extrabold text-xs uppercase tracking-wider shadow-lg flex justify-center items-center space-x-1"
                  >
                    <Check className="w-4 h-4" />
                    <span>Simulate Scan Success (GPS Match)</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        </div>
      </div>
    </div>
  );
}
