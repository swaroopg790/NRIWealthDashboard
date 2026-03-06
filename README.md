# NRI Wealth Dashboard 💰

A full-stack wealth portfolio management application for Non-Resident Indians (NRIs) with support for multiple currencies (USD and INR).

## Features ✨

- **Portfolio Overview**: Display combined wealth across backend and user-added accounts
- **Multi-Currency Support**: Automatic USD/INR conversion with real-time display
- **Account Management**: Add, edit, and delete custom accounts
- **Asset Allocation**: Visual donut chart showing portfolio composition
- **Regional Filtering**: Filter accounts by US/India/All regions
- **Responsive Design**: Mobile-friendly with optimized layouts for tablets and phones
- **Hide/Show Toggle**: Hide INR values while keeping USD always visible

## Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Build Tool**: Maven 3.x
- **Port**: 8081
- **Language**: Java

### Frontend
- **Framework**: React 18.2.0
- **Bundler**: Vite 5.0.0
- **Port**: 5173 (or 5174 if 5173 is busy)
- **Charting**: Chart.js with react-chartjs-2
- **HTTP Client**: Axios

## Project Structure

```
nri-wealth-dashboard/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/nri/portfolio/
│       │   ├── PortfolioApplication.java
│       │   ├── controller/PortfolioController.java
│       │   ├── service/PortfolioService.java
│       │   └── model/
│       │       ├── Account.java
│       │       ├── Asset.java
│       │       └── Portfolio.java
│       └── resources/application.yml
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── pages/
        │   ├── Dashboard.jsx (Home page)
        │   └── Assets.jsx (Account management)
        ├── components/Navbar.jsx
        └── styles/
            ├── dashboard.css
            └── assets.css
```

## Getting Started

### Prerequisites
- Java 17+ (for backend)
- Node.js 16+ and npm (for frontend)
- Git (for version control)

### Installation & Setup

#### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd nri-wealth-dashboard
```

#### Step 2: Build Backend
```bash
cd backend
mvn clean package
```

This generates `target/portfolio-0.0.1-SNAPSHOT.jar`

#### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Running the Application

#### Terminal 1: Start Backend Server
```bash
cd backend
java -jar target/portfolio-0.0.1-SNAPSHOT.jar
```
**Backend will run on**: `http://localhost:8081`

#### Terminal 2: Start Frontend Server
```bash
cd frontend
npm run dev
```
**Frontend will run on**: `http://localhost:5173` (or 5174 if port is busy)

### Access the Application
Open your browser and navigate to:
```
http://localhost:5173
```

## API Endpoints

### GET `/api/portfolio/data`
Returns portfolio data with optional filtering
- Query Parameters: `filter=All|US|India`
- Response: Portfolio object with accounts, asset allocation, and totals

**Example**:
```bash
curl http://localhost:8081/api/portfolio/data?filter=All
```

### GET `/api/portfolio/total`
Returns total portfolio balance in USD
- Response: Double value

### POST `/api/portfolio/convert`
Converts amount between currencies
- Body Parameters: `amount`, `from`, `to`
- Response: Converted amount

## Default Portfolio Data

The backend comes pre-loaded with 6 accounts totaling **$165,606.88**:

### USA Accounts (3)
- Schwab Invest: $85,200
- Fidelity Funds: $54,600
- Robinhood: $23,900

### India Accounts (3)
- HDFC Securities: ₹45,000
- SBI Mutual Fund: ₹68,000
- ICICI Bank: ₹45,500

## Currency Conversion

- **USD to INR Rate**: 1 USD = 83.12 INR
- User-added INR accounts are automatically converted to USD for combined total calculation
- Display shows both USD (always visible) and INR (toggle-hideable)

## Using the Application

### Home Page (Dashboard)
1. View your combined portfolio balance at the top
2. See asset allocation in the donut chart
3. Toggle between USD/INR display
4. Filter accounts by region (All/US/India)
5. View all backend and user-added accounts

### Assets Page
1. Click the **💎** (Assets) button in bottom navigation
2. Fill the form to add a new account:
   - Account Name (e.g., "My Brokerage")
   - Region (USA/India)
   - Currency (USD/INR)
   - Balance
   - Account Type (Savings/Investment/Brokerage/Mutual Fund/Crypto)
3. Click **Add Account**
4. Edit or delete accounts as needed
5. Your home page total updates automatically

## Testing

See [FEATURE_TEST_SUMMARY.md](FEATURE_TEST_SUMMARY.md) for comprehensive step-by-step testing guide including:
- Initial state verification
- Adding accounts in different currencies
- Verifying combined total calculations
- Testing edit/delete functionality
- Testing currency conversion

## Development

### Frontend Development
- Hot module reloading enabled (Vite)
- Changes auto-refresh in browser
- CSS modules and inline styling

### Backend Development
- Spring Boot auto-restart on code changes (when using `mvn spring-boot:run`)
- All endpoints CORS-enabled for development

## Troubleshooting

### Port Already in Use
If port 8081 (backend) or 5173 (frontend) is busy:
```bash
# Kill processes on specific ports
# For backend (8081):
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# For frontend (5173):
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Vite Port Fallback
If port 5173 is busy, Vite automatically tries 5174, 5175, etc.

### Maven Build Issues
```bash
# Clean build from scratch
cd backend
mvn clean package -q
```

### Frontend Dependency Issues
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Features Roadmap

- [ ] Transaction history display
- [ ] Tax info page
- [ ] Pie chart detailed breakdown
- [ ] Data persistence (localStorage or backend database)
- [ ] User authentication & multi-user support
- [ ] Real-time market data integration
- [ ] Export portfolio as PDF
- [ ] Dark/Light theme toggle (beyond current minimalist dark theme)

## Demo Ready

✅ All features implemented and tested
✅ Both servers running and responding
✅ Sample data pre-loaded
✅ Full CRUD operations for custom accounts
✅ Responsive mobile design

**Ready to demonstrate**: Open http://localhost:5173 and test the full workflow

## License

MIT License - Feel free to use and modify

## Contact

For issues or feature requests, please contact: demo@nri-dashboard.com

---

**Last Updated**: March 6, 2026
**Version**: 1.0.0 - Release Ready
