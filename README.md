# Healthcare Report Analyzer

An AI-powered application that analyzes healthcare reports using Google Vertex AI. Upload PDF documents or images (JPG, PNG, TIFF, BMP) and get comprehensive analysis including key findings, anomalies, risks, and recommendations.

## 🚀 Features

- **Multi-format Support**: Upload PDF documents or images (JPG, PNG, TIFF, BMP)
- **AI-Powered Analysis**: Uses Google Vertex AI (Gemini 1.5 Flash) for intelligent report analysis
- **OCR Capabilities**: Extract text from images using Tesseract.js
- **Comprehensive Results**: Get summary, key findings, anomalies, risks, and recommendations
- **Modern UI**: Beautiful, responsive interface with Bootstrap 5
- **Drag & Drop**: Easy file upload with drag-and-drop support
- **Real-time Progress**: Visual progress tracking during analysis
- **Export Results**: Download analysis results as JSON
- **Health Monitoring**: Service health status indicator

## 📋 Prerequisites

- Node.js (v14 or higher)
- Google Cloud Platform account
- Vertex AI API enabled
- Service account with appropriate permissions

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd healthcare-report-analyzer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Google Cloud Credentials

1. Create a service account in Google Cloud Console
2. Download the JSON key file
3. Place it in the `backend/` folder as `service-account.json`
4. Copy `env.example` to `.env` and update the configuration:

```bash
cp env.example .env
```

Edit `.env` with your Google Cloud settings:

```env
# Google Cloud Configuration
GOOGLE_APPLICATION_CREDENTIALS=./backend/service-account.json
PROJECT_ID=your-gcp-project-id
LOCATION=us-central1

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### 4. Enable Required APIs

In Google Cloud Console, enable these APIs:
- Vertex AI API
- Cloud Vision API (optional, for enhanced image processing)

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
healthcare-report-analyzer/
├── backend/
│   ├── server.js              # Main Express server
│   ├── analyze.js             # AI analysis logic
│   ├── pdfParser.js           # PDF text extraction
│   ├── ocr.js                 # Image OCR processing
│   └── routes/
│       └── analyzeRoute.js    # API routes
├── frontend/
│   ├── index.html             # Main application page
│   ├── script.js              # Frontend JavaScript
│   └── style.css              # Custom styles
├── package.json               # Dependencies and scripts
├── env.example                # Environment variables template
└── README.md                  # This file
```

## 🔧 API Endpoints

### POST `/api/analyze`
Upload and analyze a healthcare report.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: File upload with field name `file`

**Response:**
```json
{
  "success": true,
  "message": "Analysis completed successfully",
  "data": {
    "extractedText": "Extracted text from file...",
    "analysis": {
      "summary": "Brief summary of the report",
      "keyFindings": ["Finding 1", "Finding 2"],
      "anomalies": ["Anomaly 1"],
      "risks": ["Risk 1"],
      "recommendations": ["Recommendation 1"],
      "confidence": "High",
      "documentType": "Lab Report",
      "patientInfo": "Patient information",
      "date": "2024-01-15"
    },
    "fileInfo": {
      "mimeType": "application/pdf",
      "size": 1024000,
      "textLength": 5000
    }
  }
}
```

### GET `/api/health`
Check service health status.

### GET `/api/supported-formats`
Get list of supported file formats.

## 🎯 Usage

1. **Upload File**: Drag and drop or click to upload a PDF or image file
2. **Analyze**: Click "Analyze Report" to start the AI analysis
3. **View Results**: Review the comprehensive analysis results
4. **Download**: Export results as JSON for further processing
5. **Reset**: Start over with a new file

## 🔒 Security Considerations

- File size limit: 10MB maximum
- Supported file types only
- No data persistence (stateless processing)
- CORS protection enabled
- Input validation and sanitization

## 🚀 Deployment

### Recommended Platforms (10MB File Support)

This application is optimized for deployment platforms that support **up to 10MB file uploads**:

#### 1. **Render** (Recommended)
- **File Size Limit**: 10MB+
- **Free Tier**: Available
- **Setup**: See `deploy-render.js` and `DEPLOYMENT_GUIDE.md`

#### 2. **Railway**
- **File Size Limit**: 10MB+
- **Free Tier**: Available
- **Setup**: Connect GitHub repository

#### 3. **Heroku**
- **File Size Limit**: 10MB+
- **Paid**: Starting at $7/month
- **Setup**: Use Heroku CLI

### Quick Deployment (Render)

1. Push your code to GitHub
2. Go to https://render.com
3. Connect your GitHub repository
4. Create a new Web Service
5. Configure environment variables
6. Deploy!

### Environment Variables for Production

```env
NODE_ENV=production
PORT=10000
CORS_ORIGIN=https://your-app-domain.com
GOOGLE_APPLICATION_CREDENTIALS={"your":"service-account-json"}
PROJECT_ID=your-gcp-project-id
LOCATION=us-central1
```

**Note**: This application supports up to 10MB file uploads and is optimized for Fly.io's global edge deployment.

## 🧪 Testing

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Supported Formats
```bash
curl http://localhost:3000/api/supported-formats
```

### File Upload Test
```bash
curl -X POST -F "file=@test-report.pdf" http://localhost:3000/api/analyze
```

## 🔧 Troubleshooting

### Common Issues

1. **Google Cloud Authentication Error**
   - Verify service account JSON file path
   - Check PROJECT_ID in .env
   - Ensure Vertex AI API is enabled

2. **File Upload Issues**
   - Check file size (max 10MB)
   - Verify file format is supported
   - Ensure proper MIME type

3. **OCR Processing Slow**
   - Tesseract.js downloads language data on first use
   - Subsequent runs will be faster

4. **CORS Errors**
   - Verify CORS_ORIGIN in .env
   - Check frontend URL configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Google Vertex AI for AI capabilities
- Tesseract.js for OCR functionality
- Bootstrap for UI components
- Express.js for backend framework

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Open an issue on GitHub

---

**Note**: This application is for educational and demonstration purposes. Always ensure compliance with healthcare data privacy regulations (HIPAA, GDPR, etc.) when handling real patient data.
