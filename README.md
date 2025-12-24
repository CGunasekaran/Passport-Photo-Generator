# 📸 Passport Photo Generator

A modern, AI-powered web application for creating passport-sized photos that meet official requirements for 50+ countries worldwide. Built with Next.js 16, TypeScript, and Tailwind CSS v4.

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38bdf8)

## ✨ Features

### 🌍 **50+ Countries Supported**
- Comprehensive passport photo specifications for countries across all continents
- Includes USA, UK, Canada, Germany, France, India, Australia, Japan, and many more
- Automatic dimension, DPI, and background color configuration for each country

### 🤖 **AI Face Detection**
- **MediaPipe Integration**: Advanced ML-powered face detection using Google's BlazeFace model
- **Automatic Centering**: Ensures face is properly positioned and centered
- **Real-time Validation**: Checks face size, position, and alignment
- **Smart Warnings**: Provides actionable feedback for better photo quality

### 🎨 **Background Removal**
- **AI-Powered**: Uses `@imgly/background-removal` for automatic background removal
- **Country-Specific Colors**: Automatically replaces background with correct color (white, off-white, light grey, blue, cream)
- **Clean Results**: Professional-grade background replacement

### 🖨️ **Print Layout Generator**
- **Multiple Paper Sizes**: A4 (210×297mm), Letter (8.5×11"), 4×6" photo paper
- **Multi-Copy Layout**: Generate sheets with multiple passport photos
- **Cut Guides**: Includes crop marks and corner indicators for easy cutting
- **Optimized Spacing**: Automatic calculation for maximum photos per sheet

### 🔍 **Searchable Country Selector**
- Real-time search filtering through 50+ countries
- Custom dropdown with smooth animations
- Click-outside-to-close functionality
- Keyboard-friendly interface

### 🎯 **Exact Specifications**
- Precise pixel dimensions calculated automatically
- DPI settings match official requirements (300 DPI standard)
- Country-specific photo requirements and guidelines
- High-resolution output for professional printing

## 🛠️ Technology Stack

### **Frontend Framework**
- **Next.js 16.1.1**: React framework with Turbopack for faster builds
- **React 19.2.3**: Latest React with improved performance
- **TypeScript 5**: Type-safe development

### **Styling**
- **Tailwind CSS v4**: Latest version with new @theme directive
- **Glassmorphism Effects**: Modern UI with backdrop blur and transparency
- **Gradient Theme**: Cyan to Emerald gradient color scheme
- **Responsive Design**: Mobile-first approach

### **AI/ML Libraries**
- **@mediapipe/tasks-vision**: Face detection and landmark recognition
- **@imgly/background-removal**: AI-powered background removal

### **Image Processing**
- **Canvas API**: Client-side image manipulation
- **Blob API**: Efficient file handling
- **Custom Utilities**: Face detection, background removal, print layout generation

## 📁 Project Structure

```
passport-photo-app/
├── app/
│   ├── globals.css          # Global styles with Tailwind v4 configuration
│   ├── layout.tsx           # Root layout with Header and Footer
│   └── page.tsx             # Main application page
├── components/
│   ├── CountrySelector.tsx  # Searchable dropdown for country selection
│   ├── Header.tsx           # Sticky navigation header
│   ├── Footer.tsx           # Footer with links and copyright
│   ├── ImageUploader.tsx    # File upload with AI processing options
│   ├── PassportPreview.tsx  # Preview of processed passport photo
│   ├── PrintLayoutComponent.tsx  # Print layout generator UI
│   └── SpecificationDisplay.tsx  # Display country requirements
├── data/
│   └── passportSpecs.ts     # Database of 50+ country specifications
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   ├── faceDetection.ts     # MediaPipe face detection integration
│   ├── backgroundRemoval.ts # Background removal and replacement
│   ├── printLayout.ts       # Print layout generation logic
│   └── imageProcessor.ts    # Core image processing functions
└── public/                  # Static assets
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd passport-photo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📖 How to Use

### Step 1: Select Your Country
- Use the searchable dropdown to find your destination country
- Type to filter through 50+ countries
- Requirements are automatically loaded

### Step 2: Configure AI Options
- **AI Face Detection**: Toggle on for automatic face centering
- **Background Removal**: Toggle on to replace background with correct color

### Step 3: Upload Your Photo
- Click the upload area or drag & drop your photo
- Supports JPG and PNG formats (up to 10MB)
- Photo is processed instantly with AI enhancements

### Step 4: Review Results
- Preview your passport-sized photo
- Check face detection warnings and suggestions
- View exact specifications being applied

### Step 5: Download or Print
- **Download**: Save the processed passport photo
- **Print Layout**: Generate printable sheet with multiple copies
- Choose paper size: A4, Letter, or 4×6"

## 🎨 Design Features

### Modern UI/UX
- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradient Theme**: Cyan (#0891b2) to Emerald (#10b981)
- **Smooth Animations**: Hover effects, transitions, and transforms
- **Card-based Layout**: Clean, organized component design

### Background Design
- Multi-layered radial gradients
- Subtle grid pattern overlay
- Responsive color scheme
- Professional appearance

## 🔧 Key Utilities

### `faceDetection.ts`
```typescript
- initializeFaceDetector(): Initialize MediaPipe model
- detectFace(imageElement): Detect face in image
- cropToFace(imageUrl, detection): Crop and center face
```

### `backgroundRemoval.ts`
```typescript
- removeAndReplaceBackground(imageFile, options): Remove and replace background
- getBackgroundColor(colorName): Get country-specific background color
```

### `printLayout.ts`
```typescript
- calculatePrintLayout(paperSize, photoSpec): Calculate layout dimensions
- generatePrintLayout(imageUrl, spec, config): Generate printable sheet
- downloadPrintLayout(imageUrl, spec, config): Download as JPEG
```

### `imageProcessor.ts`
```typescript
- resizeImageToPassportSize(file, width, height, options): Main processing function
- Integrates face detection and background removal
- Outputs high-quality JPEG blob
```

## 📋 Country Specifications

Each country specification includes:

```typescript
interface PassportSpec {
  country: string;           // Country name
  countryCode: string;       // ISO country code
  widthMm: number;          // Width in millimeters
  heightMm: number;         // Height in millimeters
  widthPx: number;          // Width in pixels (at 300 DPI)
  heightPx: number;         // Height in pixels (at 300 DPI)
  dpi: number;              // Resolution (usually 300)
  backgroundColor: string;   // Required background color
  requirements: string[];    // Additional requirements
}
```

### Supported Countries (50+)
🇺🇸 United States • 🇬🇧 United Kingdom • 🇨🇦 Canada • 🇦🇺 Australia • 🇩🇪 Germany • 🇫🇷 France • 🇮🇹 Italy • 🇪🇸 Spain • 🇯🇵 Japan • 🇨🇳 China • 🇮🇳 India • 🇧🇷 Brazil • 🇲🇽 Mexico • 🇿🇦 South Africa • 🇰🇷 South Korea • 🇸🇬 Singapore • 🇦🇪 UAE • 🇸🇦 Saudi Arabia • and many more...

## 🌟 Advanced Features

### Face Detection Validation
- Face count verification (single person)
- Face size check (not too small/large)
- Horizontal centering validation
- Vertical positioning check
- Edge proximity warnings
- Confidence scoring

### Background Colors Supported
- `white`: Pure white (#FFFFFF)
- `off-white`: Slightly off-white (#F5F5F5)
- `light-grey`: Light grey (#E0E0E0)
- `cream`: Cream color (#FFF8DC)
- `blue`: Light blue (#E3F2FD)

### Print Layout Features
- Automatic photo arrangement in grid
- Configurable spacing between photos
- Corner markers for precise cutting
- Dashed cut lines
- Centered alignment
- Maximum photos per sheet calculation

## 🔗 External Links

- **Portfolio**: [gunasekaran-portfolio.vercel.app](https://gunasekaran-portfolio.vercel.app/)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **MediaPipe**: [developers.google.com/mediapipe](https://developers.google.com/mediapipe)

## 📄 License

This project is created by **Gunasekaran** © 2025. All rights reserved.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Support

For support, please visit [gunasekaran-portfolio.vercel.app](https://gunasekaran-portfolio.vercel.app/)

---

**Made with ❤️ by Gunasekaran**
