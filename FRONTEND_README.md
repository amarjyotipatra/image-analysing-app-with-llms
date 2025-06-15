# Receipt Extractor Frontend

A modern React frontend application for extracting receipt data from images using AI. This application connects to a backend API that processes receipt images using Google Gemini AI.

## Features

- **File Upload**: Drag and drop or click to upload receipt images (.jpg, .jpeg, .png)
- **File Preview**: Preview selected files with metadata before processing
- **Real-time Processing**: Visual loading indicators during extraction
- **Results Display**: Beautiful presentation of extracted receipt data
- **Error Handling**: Graceful error handling with user-friendly messages
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **CSS3** for styling and animations
- **Fetch API** for backend communication

## Project Structure

```
src/
├── components/
│   ├── LandingPage.tsx      # File upload interface
│   ├── FilePreview.tsx      # Selected file preview
│   ├── LoadingView.tsx      # Loading state with animation
│   ├── ResultsView.tsx      # Extraction results display
│   └── ErrorView.tsx        # Error handling component
├── types/
│   └── receipt.ts           # TypeScript interfaces
├── App.tsx                  # Main application component
├── main.tsx                 # Application entry point
└── index.css                # Global styles and component styling
```

## Getting Started

### Prerequisites

- Node.js v18+
- npm v10+
- Backend API running on `http://localhost:3000`

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   - Navigate to `http://localhost:5174` (or the port shown in terminal)

### Building for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## API Integration

The frontend connects to the backend API at `http://localhost:3000` with the following endpoint:

- **POST** `/receipt/extract-receipt-details`
  - Accepts multipart/form-data with a file field
  - Returns extracted receipt data in JSON format

### Expected API Response Format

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

## Application Flow

1. **Landing Page**: User uploads a receipt image
2. **File Preview**: Shows selected file details with options to cancel or proceed
3. **Loading State**: Displays progress while AI processes the image
4. **Results Display**: Shows extracted data alongside the original image
5. **Error Handling**: Shows error messages with retry options

## Features in Detail

### File Upload
- Supports drag and drop functionality
- File type validation (.jpg, .jpeg, .png)
- Visual feedback during file selection

### File Preview
- Shows file name, size, and upload timestamp
- Options to cancel or proceed with extraction
- File size formatting (Bytes, KB, MB, GB)

### Loading State
- Animated spinner and progress bar
- "Extracting receipt contents..." message
- Smooth transitions between states

### Results Display
- Side-by-side layout with image and extracted data
- Formatted currency display
- Scrollable item list for long receipts
- Professional styling matching the provided designs

### Error Handling
- Network error handling
- Invalid file type messages
- API error display with retry options
- User-friendly error messages

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

Key responsive features:
- Flexible layouts that adapt to screen size
- Touch-friendly interface elements
- Optimized font sizes and spacing
- Collapsible layouts on smaller screens

## Testing

The application includes sample receipt images in the `sample-receipts/` directory for testing purposes.

### Manual Testing Steps

1. Upload a receipt image from `sample-receipts/`
2. Verify file preview shows correct details
3. Click "Extract Receipt Contents"
4. Verify loading state appears
5. Confirm results display properly
6. Test error scenarios (invalid files, network issues)

## Development Notes

- The application uses modern React hooks (useState) for state management
- CSS animations enhance user experience
- Error boundaries handle unexpected errors gracefully
- TypeScript provides type safety throughout the application

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

---

## Original Project Setup Instructions

### Project Initialization

1. Clone this repository locally

2. Create a new working branch (e.g. `git checkout -b working-branch`)

3. Set your node environment

   - Run `nvm install && nvm use`, or

   - Alternatively manually set your node to v18+ and npm to v10+

4. Run `npm install` to install dependencies

   Note: Ensure you have properly set your node version before this step

5. Run `npm run dev` to spin-up the frontend

   The terminal should display the port to view the frontend application in your browser (e.g. `http://localhost:5173/`).

   You can check that the frontend is running correctly by opening the provided url in your browser, where you should see a simple "Hello World" landing page.

### Project Work

1. Complete all of your work in the working branch that you created above

2. Push commits to your remote working branch as often as you need

### Project Submission

When you are ready to submit your work:

1. Create a PR into `main` branch

2. Merge the above PR

**⚠️ IMPORTANT: The above action is a one-time submission event. Do not open a PR until you are ready to submit your project.**
