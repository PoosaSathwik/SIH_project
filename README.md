# Test and Trust - Medicine Database Website

A comprehensive medicine information system with AI-powered features, multi-language support, and modern web technologies.

## 🚀 Quick Start in VS Code

### Prerequisites
- Node.js (v16 or higher)
- VS Code
- Git

### Setup Instructions

1. **Clone and Open in VS Code**
   ```bash
   git clone <repository-url>
   cd test-and-trust
   code .
   ```

2. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Or use VS Code's integrated terminal and press `Ctrl+Shift+P` → "Tasks: Run Task" → "dev"

4. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - Or use the VS Code debugger (F5) to launch Chrome with debugging

## 🛠️ VS Code Features

### Recommended Extensions
The project includes a `.vscode/extensions.json` file that will prompt you to install recommended extensions:
- **Prettier** - Code formatting
- **ESLint** - Code linting
- **Tailwind CSS IntelliSense** - CSS class suggestions
- **TypeScript** - Enhanced TypeScript support
- **Error Lens** - Inline error display
- **Path Intellisense** - File path autocompletion

### Keyboard Shortcuts
- `F5` - Start debugging in Chrome
- `Ctrl+Shift+P` → "Tasks: Run Task" - Run npm scripts
- `Ctrl+S` - Auto-format and fix ESLint issues on save
- `Ctrl+Shift+\`` - Open integrated terminal

### Debugging
- Set breakpoints in your TypeScript/React code
- Press `F5` to launch Chrome with debugging enabled
- Debug directly in VS Code with full source map support

## 📁 Project Structure

```
test-and-trust/
├── .vscode/                 # VS Code configuration
│   ├── settings.json        # Editor settings
│   ├── extensions.json      # Recommended extensions
│   ├── launch.json         # Debug configuration
│   └── tasks.json          # Task runner configuration
├── src/
│   ├── components/         # React components
│   ├── data/              # Medicine database and translations
│   ├── types/             # TypeScript type definitions
│   └── App.tsx            # Main application component
├── public/                # Static assets
└── package.json          # Dependencies and scripts
```

## 🎯 Features

- **Universal Medicine Search**: Search any medicine from multiple sources:
  - Local database of 1000+ medicines for instant results
  - FDA API for official drug information
  - RxNav API from National Library of Medicine
  - AI-powered medicine information service
- **Smart Search Suggestions**: Get real-time suggestions as you type
- **Multi-language Support**: English, Hindi, Telugu
- **AI Features**: Drug interactions, alternatives, symptom search
- **Voice Search**: Hands-free medicine lookup
- **PDF Export**: Download medicine information
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile and desktop optimized

## 🌐 Data Sources

- **OpenFDA API**: Official FDA drug labeling data
- **RxNav API**: National Library of Medicine drug information
- **Local Database**: 1000+ pre-loaded medicines for instant search
- **AI Service**: Intelligent medicine information generation

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Development Tips

1. **Auto-formatting**: Code is automatically formatted on save using Prettier
2. **Error Detection**: ESLint errors are shown inline with Error Lens extension
3. **Tailwind IntelliSense**: Get CSS class suggestions while typing
4. **TypeScript Support**: Full type checking and IntelliSense
5. **Hot Reload**: Changes are reflected immediately in the browser
6. **API Integration**: External APIs provide real-time medicine data
7. **Offline Support**: Local database ensures functionality without internet

## 🐛 Troubleshooting

### Common Issues

1. **Dependency Installation Errors**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Port Already in Use**
   ```bash
   # Kill process on port 5173
   npx kill-port 5173
   npm run dev
   ```

3. **TypeScript Errors**
   - Restart TypeScript server: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

4. **Extension Issues**
   - Reload VS Code: `Ctrl+Shift+P` → "Developer: Reload Window"

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy to your preferred hosting service**
   - Vercel, Netlify, or any static hosting service
   - Upload the `dist` folder contents
   - Configure environment variables for API keys if needed

## 🔑 API Configuration

To enable external API features:

1. **FDA API**: Get a free API key from [OpenFDA](https://open.fda.gov/apis/authentication/)
2. **OpenAI API**: For enhanced AI features, add your OpenAI API key
3. **Environment Variables**: Create a `.env` file with your API keys

```env
VITE_FDA_API_KEY=your_fda_api_key
VITE_OPENAI_API_KEY=your_openai_api_key
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review VS Code's integrated terminal for error messages
3. Ensure all recommended extensions are installed
4. Verify Node.js version compatibility

---

**Happy Coding! 🎉**