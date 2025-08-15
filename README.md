# AnagramFinder 🔤

A full-stack web application that finds anagrams for 5-character Hungarian words. The application searches through a curated list of existing Hungarian words to find valid anagrams.

## 🌟 Features

- **Hungarian Language Support**: Accepts 5-character Hungarian words with proper accented characters (áéíóöőúüű)
- **Real-time Validation**: Client-side validation with immediate feedback
- **Responsive Design**: Bootstrap-styled interface that works on desktop and mobile
- **Fast API**: ASP.NET Core Web API for efficient anagram processing
- **Word List**: Searches through a comprehensive list of existing Hungarian words

## 🏗️ Architecture

This project consists of two main components:

### Backend API
- **Technology**: ASP.NET Core Web API (.NET 8, C# 12)
- **IDE**: Visual Studio IDE
- **AI Assistant**: GitHub Copilot (GPT-4.1)
- **Endpoint**: POST `/api/anagram`
- **Input**: JSON object with a 5-character Hungarian word
- **Output**: Array of anagram strings

### Frontend Client
- **Technology**: Angular (Latest version with standalone components)
- **IDE**: Visual Studio Code
- **AI Assistants**: GitHub Copilot & Claude Sonnet 4
- **Styling**: Bootstrap 5
- **Features**: Real-time validation, responsive design, Hungarian character support

## 🚀 Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Angular CLI](https://angular.dev/cli)

### Running the Backend API

1. Navigate to the API project directory:
   ```bash
   cd Anagramma
   ```

2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```

3. Run the API:
   ```bash
   dotnet run
   ```

The API will be available at `https://localhost:7000` (or the port shown in the console).

### Running the Frontend Client

1. Navigate to the Angular project directory:
   ```bash
   cd anagramma-client
   ```

2. Install npm packages:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```

The client will be available at `http://localhost:4200`.

## 📖 Usage

1. Open your browser and navigate to `http://localhost:4200`
2. Enter a 5-character Hungarian word (e.g., "árvíz", "tükör", "virág")
3. Click "Find Anagrams" to search for valid anagrams
4. View the results displayed as Bootstrap badges

### Validation Rules

- **Length**: Exactly 5 characters
- **Characters**: Only Hungarian letters (a-z, áéíóöőúüű)
- **No numbers or special characters allowed**

## 🛠️ Development Tools & AI Assistance

### Frontend Development
- **IDE**: Visual Studio Code
- **AI Assistants**: 
  - GitHub Copilot (Primary code generation)
  - Claude Sonnet 4 (Architecture guidance and code review)

### Backend Development
- **IDE**: Visual Studio IDE
- **AI Assistant**: GitHub Copilot (GPT-4.1)

### Development Philosophy
The business logic and core functionality were created collaboratively with AI assistants. While the AI tools provided code generation and suggestions, the main concepts, architecture decisions, and requirements were human-driven through careful prompting and iteration.

## 📁 Project Structure

```
AnagramFinder/
├── Anagramma/                 # ASP.NET Core Web API
│   ├── Controllers/           # API Controllers
│   ├── Helpers/              # Business logic helpers
│   ├── Interfaces/           # Service interfaces
│   ├── Models/               # Data models
│   ├── szavak.txt            # Hungarian word list
│   └── Program.cs            # API configuration
├── anagramma-client/         # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── anagram-finder/    # Main component
│   │   │   ├── services/          # API service
│   │   │   └── ...
│   │   └── styles.css        # Global styles (Bootstrap)
│   ├── package.json          # npm dependencies
│   └── angular.json          # Angular configuration
└── Anagramma.sln             # Visual Studio solution file
```

## 🔧 API Reference

### Find Anagrams

**POST** `/api/anagram`

**Request Body:**
```json
{
  "word": "árvíz"
}
```

**Response:**
```json
[
  "víráz",
  "zárvá"
]
```

Returns an empty array `[]` if no anagrams are found.

## 🎨 Screenshots

*Add screenshots of your application here*

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Hungarian word list compilation
- Bootstrap team for the excellent CSS framework
- Angular team for the robust frontend framework
- Microsoft for .NET and Visual Studio tools
- GitHub Copilot and Claude AI for development assistance
