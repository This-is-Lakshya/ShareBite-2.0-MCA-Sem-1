# ShareBite Dashboard Links

## Authentication System

### 🔐 Authentication Required
**All dashboard routes now require authentication. Users cannot access `/ngo` or `/donor` dashboards without registering and logging in.**

## Authentication Routes

### 🔐 Main Auth Selection
**Route:** `/auth`
- Choose to register/login as NGO or Individual
- Gateway to all authentication flows

### 📝 Registration Pages

**NGO Registration**
**Route:** `/auth/register/ngo`

**Form Fields:**
1. Organization's Name
2. Official Gmail
3. Phone Number
4. Registered Address
5. Pincode
6. Registration Number / NGO ID
7. Website URL (optional)
8. Password
9. Confirm Password

**On Success:** Automatically logged in and redirected to `/ngo` (NGO Dashboard)

---

**Individual/Donor Registration**
**Route:** `/auth/register/donor`

**Form Fields:**
1. Full Name
2. Email Address
3. Phone Number
4. Address
5. Password
6. Confirm Password

**On Success:** Automatically logged in and redirected to `/donor` (Donor Dashboard)

---

### 🔑 Login Page (Unified)
**Route:** `/auth/login`
- Single login page for both NGO and Individual users
- Uses query parameter `?type=ngo` or `?type=donor` to indicate user type
- Automatically redirects to appropriate dashboard based on user type
- **NGO users** → `/ngo`
- **Donor users** → `/donor`

---

## Access Both Dashboards

### 🏠 Home Page
**Route:** `/`
- Landing page with "Get Started - Register / Login" button
- No direct links to dashboards (authentication required)
- Shows features for both NGOs and Individuals

### 🏢 NGO Dashboard
**Route:** `/ngo` 🔒 **Protected Route**

**Access:** Must be logged in as NGO user

**Features:**
- View donation requests in table/card format
- Accept or contact donors
- Interactive bar charts showing accepted requests over time periods (1M, 3M, 6M, 1Y, 3Y)
- Statistics: Total Accepted, Pending Requests, Food Distributed
- WhatsApp-style chat interface
- Notification panel
- Organization profile with verification status
- Logout button in sidebar (desktop) and mobile menu
- Fully responsive (mobile, tablet, desktop)

**Navigation Options:**
- Dashboard
- New Requests
- Profile
- Logout

---

### 👤 Donor Dashboard
**Route:** `/donor` 🔒 **Protected Route**

**Access:** Must be logged in as Donor user

**Features:**
- Raise donation requests with comprehensive form
- Location picker with interactive map
- Track donation history with bar charts
- View donation statistics and impact
- Personal profile management
- Logout button in sidebar (desktop) and mobile menu
- Fully responsive (mobile, tablet, desktop)

**Navigation Options:**
- Dashboard
- Raise Request
- Profile
- Logout

**Raise Request Form Fields:**
- Food Type (Raw/Cooked/Packaged)
- Quantity
- Location (with map picker)
- Time it was cooked
- Contact Number
- Additional Details

---

## Authentication Flow

1. **User visits** `/` (Home page)
2. **Clicks "Get Started"** → `/auth`
3. **Selects account type** (NGO or Individual)
4. **Registers** at `/auth/register/ngo` or `/auth/register/donor`
   - Form validation (password confirmation, required fields)
   - Auto-login upon successful registration
5. **Or logs in** at `/auth/login?type=ngo` or `/auth/login?type=donor`
6. **Redirected to appropriate dashboard**
   - NGO users → `/ngo`
   - Donors → `/donor`
7. **Protected routes** prevent unauthorized access
   - Attempting to access dashboards without login → redirected to `/auth`
   - Attempting to access wrong dashboard type → redirected to correct dashboard
8. **Logout** clears session and redirects to home page

---

## Security Features

- ✅ Protected routes with authentication checks
- ✅ User type validation (NGO vs Donor)
- ✅ Automatic redirects for unauthorized access
- ✅ Logout functionality in both dashboards
- ✅ Session management via localStorage
- ✅ Form validation on registration

## Color Scheme
- Primary Gradient: `#ff5f3f` to `#fda600`
- Highlight Color: `#ff6e32`
- Background: White/Orange-50 gradient
- Text: Gray-900

## Responsive Breakpoints
- Mobile: < 768px (hamburger menu, stacked layout, card views)
- Tablet: 768px - 1024px (adaptive layouts)
- Desktop: > 1024px (full sidebar, optimal layouts)