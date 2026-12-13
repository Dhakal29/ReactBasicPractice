# ⚛️ React Basic Practice

A personal learning project to practice React and backend development with **React 19**, **Vite**, **Tailwind CSS v4**, **Python**, and **FastAPI**. The `routerpage/` app connects to a SQLite database through FastAPI for signup, login, and profile retrieval.

---

## 🚀 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | ^19 | UI library |
| Vite | ^8 | Dev server & bundler |
| Tailwind CSS | ^4 | Utility-first styling |
| @tailwindcss/vite | ^4 | Tailwind Vite plugin (no config file needed) |
| Python | 3.10+ | Backend language |
| FastAPI | 0.166.0 | API routes, request validation, and interactive docs |
| SQLModel | 0.0.50 | Database models and sessions |
| SQLite | Python built-in | Local database storage |
| pwdlib with Argon2 | 0.4.2 | Password hashing and verification |

---

## 📁 Project Structure

The repository contains separate React practice apps and a Python backend:

```text
ReactBasicPractice/
├── src/                     # Original React exercises (detailed below)
├── contextapi/              # React Context exercises
├── routerpage/              # React Router app connected to FastAPI
│   └── src/
│       ├── api.js           # Backend URL using the frontend hostname, port 8000
│       ├── context/         # Current user, session restoration, and logout
│       └── components/
│           ├── Auth/        # Signup and login forms
│           ├── Profile/     # Profile display, editing UI, and route guard
│           └── BackendMessage.jsx  # String merge form and image display
└── backend/
    ├── main.py              # FastAPI app, startup, CORS, and practice endpoints
    ├── database.py          # SQLite engine, table creation, and request sessions
    ├── models.py            # User and LoginSession tables
    ├── schemas.py           # Request and public response validation
    ├── security.py          # Argon2 hashing and session token helpers
    ├── dependencies.py      # Identify the signed-in user from a session cookie
    ├── routes/
    │   ├── auth.py          # Signup, login, and logout
    │   └── profile.py       # Current user profile retrieval
    ├── requirements.txt
    └── database.db          # Generated locally; excluded from Git
```

Original frontend structure:

```
src/
├── main.jsx              # App entry point — renders ColorChangerApp (with PasswordGenerator + CurrencyConverter inside)
├── App.jsx               # Practice playground (counters, profile card, shopping list)
├── index.css             # Global styles + Tailwind import
├── hooks/
│   └── userCurrencyInfo.js     # Custom hook — fetches live exchange rates from API
└── components/
    ├── CurrencyConverter.jsx   # 💱 Full currency converter (uses hook + InputCurrency)
    ├── InputCurrency.jsx       # Reusable currency input field with dropdown
    ├── PasswordGenerator.jsx   # 🔐 Password Generator mini-app
    ├── ColorPart.jsx           # Full-screen background color component
    ├── Button.jsx              # Reusable button component
    ├── Profile.jsx             # Profile dropdown with logout modal
    ├── ShoppingList.jsx        # Filterable shopping list
    ├── CounterCard.jsx         # Individual counter with increment/reset/delete
    ├── AddCounterForm.jsx      # Form to add new counters
    ├── Card.jsx                # User profile card (Tailwind styled)
    └── customreact.js          # Custom React renderer (learning exercise)
```

---

## 🧩 Components Built

### 💱 Currency Converter (`CurrencyConverter.jsx` + `InputCurrency.jsx` + `userCurrencyInfo.js`)
A fully functional real-time currency converter featuring:
- **From field** — type an amount and select the source currency
- **To field** — select the target currency, displays the converted result (read-only)
- **⇅ Swap button** — instantly swaps both currencies and amounts
- **Convert button** — calculates `amount × rate` and shows the result
- **160+ currencies** supported (USD, EUR, NPR, INR, GBP, JPY and more)
- **Auto re-fetch** — API is called again whenever the `from` currency changes

> Uses a **custom hook** `useCurrencyInfo(currency)` with `useState` + `useEffect`  
> API: `https://open.exchangerate-api.com/v6/latest/{currency}` — **free, no API key needed**

**Data flow:**
```
useCurrencyInfo(from)        ← fetches live rates from API
      ↓ returns rates {}
CurrencyConverter.jsx        ← manages state (amount, from, to, convertedAmount)
      ↓ passes props
InputCurrency (From)         ← user types amount + picks source currency
InputCurrency (To)           ← shows result, read-only
      ↓ on submit
amount × rates[to]           ← conversion formula
```

---

### 🔐 Password Generator (`PasswordGenerator.jsx`)
A fully interactive password generator featuring:
- **Length slider** — choose password length from 6 to 32 characters
- **Include Numbers** checkbox — toggle digits (0–9)
- **Include Symbols** checkbox — toggle special characters (!@#$...)
- **Generate button** — creates a random password instantly
- **Copy to clipboard** button — copies with a "✅ Copied!" confirmation

> Uses `useState` and `useCallback` hooks

---

### 🎨 Color Changer (`ColorPart.jsx` + `ColorChangerApp` in `main.jsx`)
A full-screen background color switcher:
- Fixed full-screen background (`position: fixed`) that changes color on button click
- Color buttons: Red, Blue, Green, Yellow, Purple, Black
- The **Password Generator** is embedded inside this view using `position: relative` + `zIndex` to appear above the fixed background

> Uses `useState` hook and inline styles with `zIndex` layering

---

### 👤 Profile Dropdown (`Profile.jsx`)
A user profile menu in the top-right corner:
- Click avatar to toggle dropdown (About / Settings / Logout)
- Logout triggers a **confirmation modal** with backdrop blur
- Modal closes when clicking outside (stopPropagation pattern)

> Uses `useState` with multiple boolean flags for UI state

---

### 🛒 Shopping List (`ShoppingList.jsx`)
A filterable list of grocery items:
- Toggle between **All Products** and **Fruits Only**
- Items color-coded: magenta for fruits, green for vegetables
- Badge labels (Fruit / Vegetable) on each item
- Rendered using `.map()` over a data array

> Uses `useState` + `Array.filter()` + conditional styling

---

### 🔢 Counter Cards (`CounterCard.jsx` + `AddCounterForm.jsx`)
A dynamic counter system in `App.jsx`:
- Add new counters by name via a form
- Each counter has: **Increment**, **Reset**, **Delete**, and **Increase Target** buttons
- Counters are disabled when they hit their target
- **Search** counters by label
- **Filter** by target size (show all vs. target ≥ 10)
- **Reset All** button to reset every counter at once

> Uses `useState` with array state, `.map()`, `.filter()`, and lifting state up

---

### 🃏 Card (`Card.jsx`)
A simple user profile card styled with Tailwind CSS:
- Displays avatar image, name, and email
- Dark mode support via Tailwind's `dark:` variants

---

### 🛠️ Custom React Renderer (`customreact.js`)
A learning exercise that manually implements a basic version of React's rendering:
- Takes a custom JS element object `{ type, props, children }`
- Creates a real DOM element and appends it to the container
- Demonstrates what `React.createElement` does under the hood

---

## 💡 React Concepts Practiced

- ✅ JSX syntax and transpilation
- ✅ Functional components
- ✅ `useState` hook (single values, booleans, arrays of objects)
- ✅ `useCallback` hook for memoized functions
- ✅ **Custom hooks** (`useCurrencyInfo`) with `useEffect` + `useState`
- ✅ **API integration** with `fetch` (no API key, free open endpoint)
- ✅ Props and prop destructuring
- ✅ Conditional rendering (`&&`, ternary)
- ✅ List rendering with `.map()` and `key`
- ✅ Lifting state up
- ✅ Event handling (`onClick`, `onChange`)
- ✅ Controlled inputs (text, range, checkbox)
- ✅ Component composition
- ✅ `zIndex` layering with fixed/relative positioning
- ✅ Tailwind CSS utility classes
- ✅ Dark mode with `prefers-color-scheme`
- ✅ `React.createElement` vs JSX
- ✅ Custom DOM renderer (manual `createElement`)

---

## 🏃 Running the Project

### Original React practice app

Run from the repository root:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### FastAPI backend

In a terminal, starting from the repository root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
fastapi dev main.py
```

On subsequent runs, activate the existing environment and start FastAPI. On Windows, activate with `.venv\Scripts\activate` instead.

- API: [http://localhost:8000](http://localhost:8000)
- Interactive API docs: [http://localhost:8000/docs](http://localhost:8000/docs)
- SQLite tables are created at startup in `backend/database.db`. Creating tables does not migrate existing table columns.

### React Router app with signup and profiles

In a second terminal, starting from the repository root:

```bash
cd routerpage
npm install
npm run dev -- --port 5173 --strictPort
```

Stop the original root app first if it occupies port 5173. The root app and `routerpage/` are separate Vite apps; the authentication pages are in `routerpage/`.

| Frontend route | Purpose |
|---|---|
| `/signup` | Create an account |
| `/login` | Sign in and redirect to the profile |
| `/profile` | Display the signed-in user's name and read-only email |
| `/backend` | Merge two strings and display a backend image |

Use [http://localhost:5173](http://localhost:5173). Authentication requests use the same hostname on port 8000 and send cookies with `credentials: 'include'`. FastAPI allows credentialed requests from `localhost:5173` and `127.0.0.1:5173`.

## 🐍 FastAPI endpoints

| Method | Endpoint | Behavior |
|---|---|---|
| GET | `/` | Return a backend greeting |
| GET | `/items/{item_id}?q=example` | Return an integer item ID and optional query string |
| POST | `/merge` | Join the JSON fields `first` and `second`; return `merged` |
| GET | `/image` | Serve the PNG configured in `main.py` |
| POST | `/auth/signup` | Store a user; return public user details with status 201 |
| POST | `/auth/login` | Verify credentials and set an HttpOnly session cookie |
| POST | `/auth/logout` | Revoke the current session and clear its cookie; return 204 |
| GET | `/profile/me` | Return the signed-in user's ID, name, and email; return 401 without a valid session |

Example signup body:

```json
{
  "name": "Bibek",
  "email": "bibek@example.com",
  "password": "example-password-123"
}
```

Login uses the same `email` and `password` fields without `name`. Signup requires a valid email, a nonempty name, and a password of at least eight characters. The frontend also checks password confirmation. Duplicate emails are rejected with 409, and incorrect login credentials return 401.

### Database and login sessions

- The `user` table stores names, normalized emails, and Argon2 password hashes. Original passwords are not stored or returned.
- The `loginsession` table stores a user ID, a hashed random session token, and its expiry. Sessions last seven days.
- The browser stores the original session token in an HttpOnly cookie. React restores the current user through `/profile/me` after a refresh.
- Logout deletes the session from the database and clears the cookie.
- For HTTPS hosting, set `COOKIE_SECURE=true`; the local HTTP development default is `false`.

Profile editing currently updates React state for the current visit. Saving name or bio changes to the database is not implemented yet. The image endpoint requires the PNG named in `backend/main.py` to exist locally.

To inspect stored users without displaying password hashes, run from `backend/`:

```bash
sqlite3 database.db "SELECT id, name, email FROM user;"
```

### Frontend build

From `routerpage/`:

```bash
npm run build
```
