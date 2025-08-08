# Flataway Dashboard

## Overview
Flataway Dashboard is a customizable dashboard built with Next.js that allows users to create and manage a 3x3 grid of buttons. Each button can be configured with a hyperlink and a color. If a button's hyperlink is not set, clicking the button will navigate the user to a configuration page where they can set the button's properties.

## Features
- Responsive 3x3 grid layout
- Dynamic button configuration
- Local storage for persistent button settings
- Edit and delete functionality for button configurations

## Project Structure
```
flataway-dashboard
├── src
│   ├── components
│   │   ├── DashboardGrid.tsx
│   │   ├── DashboardCell.tsx
│   │   └── ConfigForm.tsx
│   ├── pages
│   │   ├── index.tsx
│   │   └── config
│   │       └── [cellId].tsx
│   ├── hooks
│   │   └── useButtonConfig.ts
│   ├── styles
│   │   └── globals.css
│   └── types
│       └── index.ts
├── public
│   └── favicon.ico
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/flataway-dashboard.git
   ```
2. Navigate to the project directory:
   ```
   cd flataway-dashboard
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Running the Application
To start the development server, run:
```
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the dashboard.

## Usage
- Click on any button in the grid to navigate to its configured hyperlink.
- If a button does not have a hyperlink set, you will be redirected to the configuration page.
- Use the configuration form to set or edit the button's hyperlink and color.
- Button configurations are stored in local storage, making them persistent across sessions.

## Contributing
Feel free to submit issues or pull requests to improve the project. 

## License
This project is licensed under the MIT License.