# Receipt Extractor Frontend

A modern React frontend application for extracting receipt data from images using AI. This application connects to a backend API that processes receipt images using Google Gemini AI.

## Overview

This frontend application allows users to upload receipt images, which are then processed by an AI-powered backend to extract key information such as vendor details, items, costs, tax, and totals. The extracted data is displayed in a clean, user-friendly interface.

## Features

- **File Upload**: Drag and drop or click to upload receipt images (.jpg, .jpeg, .png)
- **File Preview**: Preview selected files with metadata before processing
- **Real-time Processing**: Visual loading indicators during extraction
- **Results Display**: Beautiful presentation of extracted receipt data alongside original image
- **Error Handling**: Graceful error handling with user-friendly messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19** with TypeScript for type safety
- **Vite** for fast development and building
- **CSS3** for modern styling and animations
- **Fetch API** for backend communication

## Prerequisites

Before running this project, ensure you have:

- **Node.js v18+** 
- **npm v10+**
- **Backend API running on port 3000** (see Backend Setup section)

## Installation & Setup

### 1. Clone and Setup

```bash
# Clone the repository locally
git clone <repository-url>
cd receipt-extractor-frontend

# Create a working branch
git checkout -b working-branch

# Set your node environment (if using nvm)
nvm install && nvm use
# OR manually ensure you have Node.js v18+ and npm v10+
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173/` (or the port displayed in your terminal).

### 4. Backend Setup (Required)

This frontend requires a backend API running on `http://localhost:3000`. The backend should provide:

- **POST** `/receipt/extract-receipt-details` - Main extraction endpoint
- **GET** `/` - Health check endpoint

The backend processes receipt images and returns extracted data in this format:

```json
{
  "id": "uuid-string",
  "date": "2024-01-15",
  "currency": "USD",
  "vendor_name": "Store Name",
  "receipt_items": [
    {
      "item_name": "Coffee",
      "item_cost": 4.50
    }
  ],
  "tax": 1.35,
  "total": 14.84,
  "image_url": "/uploads/filename.jpg"
}
```

## Project Structure

```
src/
├── components/
│   ├── LandingPage.tsx      # File upload interface with drag & drop
│   ├── FilePreview.tsx      # Selected file preview with metadata
│   ├── LoadingView.tsx      # Loading state with animation
│   ├── ResultsView.tsx      # Extraction results display
│   └── ErrorView.tsx        # Error handling component
├── types/
│   └── receipt.ts           # TypeScript interfaces for receipt data
├── App.tsx                  # Main application component with state management
├── main.tsx                 # Application entry point
└── index.css                # Global styles and component styling
```

## Application Flow

1. **Landing Page**: User uploads a receipt image via drag & drop or file selection
2. **File Preview**: Shows selected file details with options to cancel or proceed
3. **Loading State**: Displays animated progress while AI processes the image
4. **Results Display**: Shows extracted data alongside the original receipt image
5. **Error Handling**: Shows error messages with retry options if processing fails

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Testing

The project includes sample receipt images in the `sample-receipts/` directory for testing:

1. Start the development server (`npm run dev`)
2. Open `http://localhost:5173/` in your browser
3. Upload a sample receipt image from the `sample-receipts/` folder
4. Verify the complete extraction flow works correctly

### Manual Testing Checklist

- [ ] Landing page loads correctly
- [ ] File upload works (drag & drop and click)
- [ ] File validation rejects invalid formats
- [ ] File preview shows correct metadata
- [ ] Cancel button returns to landing page
- [ ] Extract button triggers loading state
- [ ] Results display extracted data correctly
- [ ] Error handling works for network issues
- [ ] "Start New Extraction" button works
- [ ] Responsive design works on mobile

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Development Notes

- The application uses React hooks for state management
- TypeScript provides compile-time type checking
- CSS animations enhance user experience
- Error boundaries handle unexpected errors gracefully
- Responsive design adapts to different screen sizes
- Modern fetch API handles backend communication

## Troubleshooting

### Common Issues

1. **Backend Connection Issues**
   - Ensure backend is running on `http://localhost:3000`
   - Check CORS settings on backend
   - Verify API endpoints are accessible

2. **File Upload Issues**
   - Check file size (ensure backend accepts file size)
   - Verify file format is supported (.jpg, .jpeg, .png)
   - Ensure proper file validation

3. **Build Issues**
   - Verify Node.js version (v18+)
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check for TypeScript errors: `npm run lint`

## Submission Instructions

When ready to submit:

1. Complete all work in your working branch
2. Test thoroughly with sample receipt images
3. Create a PR into `main` branch
4. Merge the PR

**⚠️ IMPORTANT: This is a one-time submission event. Do not open a PR until ready to submit.**

## Security & Privacy

- This is a private repository for Sleek evaluation purposes only
- No data is shared outside of the assessment context
- Receipt images are processed locally through the backend API
