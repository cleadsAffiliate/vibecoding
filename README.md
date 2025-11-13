# Roof Calculator (Tagberegner)

A clean and simple Next.js application for calculating roof information based on Danish building registry (BBR) data.

## Features

- **Address Autocomplete**: Type an address and get instant suggestions from the Danish Address API (DAWA)
- **BBR Integration**: Automatically fetch building information from the Danish Building and Dwelling Register
- **Local Storage**: Your last search is saved locally for convenience
- **Responsive Design**: Works beautifully on desktop and mobile devices
- **TypeScript**: Fully typed for better developer experience
- **Tailwind CSS v3**: Clean, modern styling

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v3** - Utility-first CSS framework
- **DAWA API** - Danish Address Web API for address autocomplete
- **BBR API** - Building and Dwelling Register for building data

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vibecoding
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## How It Works

1. **Address Input**: User starts typing an address in the search field
2. **Autocomplete**: DAWA API provides real-time address suggestions
3. **Selection**: User selects the correct address from suggestions
4. **Data Fetch**: App fetches building data from BBR register via API route
5. **Display**: Building information is displayed in a clean, organized format
6. **Persistence**: Selected address and data are saved to browser's local storage

## API Routes

### `/api/bbr`

Proxy endpoint for fetching building data from the Danish BBR register.

**Query Parameters:**
- `addressId` (required) - The DAWA address ID

**Response:**
- Building data in JSON format from BBR
- Error messages if data cannot be fetched

## Project Structure

```
vibecoding/
├── app/
│   ├── api/
│   │   └── bbr/
│   │       └── route.ts       # BBR API proxy
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── components/
│   ├── AddressAutocomplete.tsx # Address search component
│   └── BuildingInfo.tsx        # Building data display
├── hooks/
│   └── useLocalStorage.ts      # Local storage hook
├── types/
│   └── index.ts                # TypeScript interfaces
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Deployment

This app can be deployed to any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **Digital Ocean**
- **AWS**
- Your WordPress hosting (if it supports Node.js)

### Build for Production

```bash
npm run build
npm start
```

## WordPress Integration

To integrate this app into your WordPress site, you have several options:

1. **iFrame**: Embed the Next.js app in an iframe
2. **Subdomain**: Host on a subdomain (e.g., roof-calculator.yoursite.com)
3. **Reverse Proxy**: Use Nginx/Apache to proxy requests to the Next.js server
4. **Export Static**: Use `next export` if you don't need the API route (though BBR API won't work)

## Environment Variables

Currently, BBR credentials are hardcoded in the API route. For production, consider using environment variables:

Create a `.env.local` file:
```
BBR_USERNAME=your_username
BBR_PASSWORD=your_password
```

Then update `app/api/bbr/route.ts` to use these variables.

## License

ISC

## Support

For issues or questions, please open an issue in the repository.
