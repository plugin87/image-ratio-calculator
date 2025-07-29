# Image Ratio Calculator

A web-based tool that helps users calculate and visualize aspect ratios for images. It provides an intuitive interface to input image dimensions and automatically calculates the aspect ratio in multiple formats while identifying common aspect ratios used across different platforms and devices.

**Version:** 0.1.0  
**Owner:** designlazyyy  
**Built with:** Next.js, TypeScript, and Tailwind CSS

## Problem Statement

Designers, photographers, and content creators often need to:
- Calculate aspect ratios for images to ensure proper display across different platforms
- Identify whether their image dimensions match common aspect ratios
- Quickly adjust dimensions to fit standard ratios
- Visualize how their images will appear with specific aspect ratios

## Target Users

**Primary Users:**
- Graphic designers and digital artists
- Photographers and content creators  
- Web developers and UI/UX designers
- Social media managers

**Secondary Users:**
- Students learning about aspect ratios
- Anyone working with digital images

## Core Features

### 1. Dimension Input System
- Accept width and height inputs in pixels
- Only allow positive numeric values (integers and decimals)
- Pre-populated with 1920x1080 (16:9 HD) default values
- Real-time calculation with instant updates

### 2. Aspect Ratio Calculation Engine
- Calculate precise decimal representation (w/h)
- Use GCD algorithm for fraction simplification
- Display as "width:height" format
- Show decimal values to 3 decimal places precision

### 3. Common Ratio Recognition
- Predefined database of 8 common aspect ratios
- Automatic detection with tolerance-based matching (±0.01)
- Visual indicators for recognized ratios

### 4. Quick Ratio Application  
- One-click application of any common ratio
- Preserve current width, calculate new height
- Instant update across all displays

### 5. Visual Representation
- Proportional preview box showing aspect ratio
- Responsive design scaling within container
- Information display with dimensions, ratio, and common name
- Gradient background styling with overlay text

### 6. User Interface Components
- shadcn/ui component library with Radix UI primitives
- Dark theme with gray/blue color scheme
- Clear typography with proper hierarchy
- Lucide React icons for visual context
- Mobile-friendly responsive grid layout

## Demo

![Image Ratio Calculator Screenshot](public/placeholder.svg)

## Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd image-ratio-calculator
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Basic Usage

1. **Enter Dimensions**: Input your image width and height in pixels
2. **View Results**: See the calculated ratio in decimal, fraction, and common name formats
3. **Visual Preview**: Check the proportional preview of your aspect ratio
4. **Apply Common Ratios**: Click any common ratio button to automatically adjust your dimensions

### Supported Common Ratios

| Ratio | Name | Description |
|-------|------|-------------|
| 16:9 | Widescreen | HD Video, monitors |
| 4:3 | Traditional | TV, iPad |
| 3:2 | Photography | 35mm Film, DSLR |
| 1:1 | Square | Instagram posts |
| 21:9 | Ultra-wide | Cinematic, ultra-wide monitors |
| 5:4 | Large Format | Professional photography |
| 9:16 | Vertical | Mobile stories, TikTok |
| 2:3 | Portrait | Standard portrait photography |

## Technical Specifications

### Technology Stack
- **Framework**: Next.js 15.2.4 with React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI primitives with shadcn/ui
- **Icons**: Lucide React
- **Build Tool**: Next.js built-in bundler
- **Package Manager**: pnpm

### Architecture
- **Client-side Application**: Full client-side rendering
- **Component Structure**: Single main component with hooks
- **State Management**: React useState and useEffect
- **Calculation Logic**: Pure functions for mathematical operations

### Performance Requirements
- **Load Time**: < 2 seconds initial load
- **Calculation Speed**: Instant response to input changes (< 100ms)
- **Memory Usage**: Minimal memory footprint
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

## Project Structure

```
image-ratio-calculator/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   └── theme-provider.tsx # Theme provider
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
├── styles/               # Additional styles
├── image-ratio-calculator.tsx # Main calculator component
└── ...config files
```

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Functional Requirements

### Input Validation
- Accept only numeric values (including decimals)
- Prevent negative values
- Handle empty inputs gracefully
- Clear invalid characters automatically

### Calculation Accuracy
- Use JavaScript's built-in precision for calculations
- Implement proper GCD algorithm for fraction simplification
- Round decimal displays to 3 places
- Maintain precision in internal calculations

### Common Ratio Matching
- Compare calculated ratio against predefined list
- Use tolerance-based matching (±0.01)
- Display match status clearly
- Update matching status in real-time

## User Experience Requirements

### Usability
- **Learning Curve**: Intuitive interface requiring no tutorial
- **Accessibility**: Keyboard navigation and screen reader support
- **Error Handling**: Graceful handling of invalid inputs
- **Feedback**: Clear visual feedback for all interactions

### Visual Design
- **Color Scheme**: Dark theme with blue accents
- **Layout**: Two-column responsive grid
- **Typography**: Clear contrast and readable font sizes
- **Spacing**: Consistent padding and margins
- **Visual Hierarchy**: Clear information organization

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests and linting: `pnpm lint`
5. Commit your changes: `git commit -m 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## Development

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting (if configured)
- Tailwind CSS for styling

### Component Architecture
- Single main component with React hooks
- Pure functions for calculations
- Proper separation of concerns
- Accessible UI components

## License

© 2024 designlazyyy. All rights reserved.

## Changelog

### v0.1.0 (Current)
- Initial release
- Basic aspect ratio calculation
- Common ratio recognition
- Visual preview
- Responsive design
- Dark theme

## Success Metrics
- **User Engagement**: Time spent using the calculator
- **Accuracy**: Error-free calculations
- **Usability**: User task completion rate
- **Performance**: Page load and interaction response times

## Dependencies
- **Core Dependencies**: 41 production dependencies
- **UI Framework**: Complete Radix UI component set
- **Form Handling**: React Hook Form with Zod validation
- **Styling**: Tailwind CSS with animations
- **Icons**: Lucide React icon library
- **Development**: TypeScript and Next.js toolchain

## Constraints and Assumptions
- **Browser Dependencies**: Requires JavaScript-enabled modern browser
- **Internet Connection**: Required for initial load and assets
- **No Backend**: Purely client-side application
- **Single Language**: English interface only
- **No User Accounts**: No authentication or user data storage

## Future Enhancements
- **Batch Processing**: Calculate multiple image ratios
- **Export Functionality**: Save calculations as PDF/CSV
- **Custom Ratios**: Allow users to save custom ratios
- **Image Upload**: Direct image file analysis
- **Advanced Calculations**: Crop suggestions and resizing
- **Mobile App**: Native mobile application

## Support

For issues and feature requests, please create an issue in this repository.

---

Built with ❤️ using Next.js and TypeScript