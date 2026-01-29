<div align="center">

# 📁 Node.js File Upload System

### **Secure Multi-Field File Upload with Multer**

[![Node.js](https://img.shields.io/badge/Node.js-v14+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Multer](https://img.shields.io/badge/Multer-Middleware-FF6C37?style=for-the-badge&logo=files&logoColor=white)](https://github.com/expressjs/multer)
[![EJS](https://img.shields.io/badge/EJS-Template-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)](https://ejs.co/)

[Live Demo](#) • [Documentation](#-table-of-contents) • [Report Bug](https://github.com/dharamdan01/nodejs-file-upload-multer/issues) • [Request Feature](https://github.com/dharamdan01/nodejs-file-upload-multer/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Validation Rules](#-validation-rules)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Security Best Practices](#-security-best-practices)
- [Troubleshooting](#-troubleshooting)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 Overview

A **production-ready file upload system** built with Node.js and Express.js, demonstrating secure and efficient handling of multipart/form-data using Multer middleware. This project showcases best practices for file validation, storage management, and multi-field form handling.

### **Why This Project?**

- ✅ Implements **secure file upload** with type and size validation
- ✅ Demonstrates **Multer middleware** configuration and customization
- ✅ Showcases **file system management** with Node.js
- ✅ Features **collision-free naming** using timestamps
- ✅ Production-ready with **error handling** and **MIME type validation**

---

## ✨ Key Features

### **File Upload Capabilities**

- 📤 **Multi-Field Support** - Handles multiple file inputs (profileImage, coverImage)
- 🔒 **Type Validation** - Restricts uploads to PNG and JPEG formats only
- 📏 **Size Limits** - Enforces maximum file size of 5MB per upload
- 🎯 **MIME Type Checking** - Server-side validation for security
- ⚡ **Async Processing** - Non-blocking file operations

### **Storage Management**

- 📂 **Auto Directory Creation** - Automatically creates `uploads/` folder if missing
- 🔄 **Collision Prevention** - Timestamp-based file renaming (Date.now())
- 🗂️ **Organized Storage** - Clean directory structure for uploaded files
- 💾 **Disk Storage** - Efficient local file system storage with Multer

### **Developer Experience**

- 🎨 **EJS Frontend** - Simple, responsive upload interface
- 🔍 **Request Logging** - Console output for debugging (req.file, req.body)
- 🔄 **Hot Reload** - Nodemon integration for rapid development
- 📝 **Clean Code** - Well-structured, commented codebase
- 🛡️ **Error Handling** - Comprehensive validation and error messages

---

## 🛠️ Tech Stack

### **Backend**
- **Runtime:** Node.js (v14+)
- **Framework:** Express.js v5
- **Upload Middleware:** Multer
- **Template Engine:** EJS

### **Development Tools**
- **Process Manager:** Nodemon
- **File System:** Node.js fs module

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       Client Browser                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Upload Form (EJS Template)                         │   │
│  │  ┌───────────────────────────────────────────┐     │   │
│  │  │  Input: profileImage (PNG/JPEG)           │     │   │
│  │  │  Input: coverImage (PNG/JPEG)             │     │   │
│  │  │  Button: Upload                            │     │   │
│  │  └───────────────────────────────────────────┘     │   │
│  └──────────────────┬──────────────────────────────────┘   │
└─────────────────────┼──────────────────────────────────────┘
                      │
                      │ multipart/form-data (HTTP POST)
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    Express.js Server                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Route Handler: POST /profile                       │  │
│  │  ├─ Middleware: multer.fields()                     │  │
│  │  │  ├─ Field 1: profileImage (maxCount: 1)         │  │
│  │  │  └─ Field 2: coverImage (maxCount: 1)           │  │
│  │  └─ Response: res.redirect("/")                     │  │
│  └───────────────────┬──────────────────────────────────┘  │
│                      ▼                                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Multer Middleware Pipeline                          │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  Step 1: MIME Type Validation                  │ │  │
│  │  │  • Check: image/png or image/jpeg              │ │  │
│  │  │  • Reject: Other types                         │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  Step 2: Size Validation                       │ │  │
│  │  │  • Limit: 5MB (5 * 1024 * 1024 bytes)         │ │  │
│  │  │  • Reject: Larger files                        │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  Step 3: File Naming                           │ │  │
│  │  │  • Format: Date.now() + originalname           │ │  │
│  │  │  • Example: 1706543210123-profile.png          │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  Step 4: Disk Storage                          │ │  │
│  │  │  • Destination: uploads/                       │ │  │
│  │  │  • Auto-create directory if missing            │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────┼──────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    File System (uploads/)                    │
│  • 1706543210123-profile.png                                │
│  • 1706543210456-cover.jpeg                                 │
└─────────────────────────────────────────────────────────────┘
```

### **Request Flow**

```
User Upload → Express Route → Multer Middleware → Validation
                                                      ↓
                                              ✓ Type Check
                                              ✓ Size Check
                                                      ↓
                                              File Renamed
                                                      ↓
                                              Saved to Disk
                                                      ↓
                                              Redirect to Home
```

### **Project Structure**

```
nodejs-file-upload-multer/
│
├── uploads/                   # File storage directory (auto-created)
│   ├── 1706543210123-profile.png
│   └── 1706543210456-cover.jpeg
│
├── views/
│   └── homepage.ejs           # Upload form template
│
├── .gitignore                 # Git exclusions (includes uploads/)
├── index.js                   # Server & Multer configuration
├── package.json               # Dependencies & scripts
└── README.md                  # Documentation
```

---

## 🚀 Getting Started

### **Prerequisites**

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/dharamdan01/nodejs-file-upload-multer.git
   cd nodejs-file-upload-multer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   
   The project uses Nodemon for automatic reloading:
   ```bash
   npm start
   ```
   
   The server will start on:
   ```
   http://localhost:5002
   ```

4. **Verify the setup**
   
   You should see:
   ```
   ✅ Server is running on port 5002
   ✅ uploads/ directory created
   ```

---

## 📖 Usage Guide

### **Step-by-Step Upload Process**

1. **Open the application**
   ```
   http://localhost:5002
   ```

2. **Select files**
   - **Profile Image:** Click "Choose File" and select a PNG or JPEG image (max 5MB)
   - **Cover Image:** Click "Choose File" and select a PNG or JPEG image (max 5MB)

3. **Submit the form**
   - Click the "Upload" button

4. **Verification**
   - On success: Page redirects to homepage
   - Check terminal: See logged file information
   - Check `uploads/` folder: Files saved with timestamp prefix

### **Example Console Output**

```javascript
// Terminal output after successful upload
{
  files: {
    profileImage: [
      {
        fieldname: 'profileImage',
        originalname: 'avatar.png',
        encoding: '7bit',
        mimetype: 'image/png',
        destination: 'uploads/',
        filename: '1706543210123-avatar.png',
        path: 'uploads/1706543210123-avatar.png',
        size: 2048576
      }
    ],
    coverImage: [
      {
        fieldname: 'coverImage',
        originalname: 'banner.jpeg',
        encoding: '7bit',
        mimetype: 'image/jpeg',
        destination: 'uploads/',
        filename: '1706543210456-banner.jpeg',
        path: 'uploads/1706543210456-banner.jpeg',
        size: 3145728
      }
    ]
  }
}
```

---

## 🛡️ Validation Rules

### **MIME Type Validation**

```javascript
// Only allows PNG and JPEG formats
if(file.mimetype === 'image/png' || file.mimetype === 'image/jpeg') {
    return cb(null, 'uploads/');
}
cb(new Error("Only PNG and JPEG files are allowed"));
```

**Accepted MIME Types:**
- ✅ `image/png`
- ✅ `image/jpeg`
- ❌ `image/gif` (rejected)
- ❌ `image/webp` (rejected)
- ❌ `application/pdf` (rejected)

### **File Size Validation**

```javascript
// Maximum 5MB per file
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB = 5,242,880 bytes
});
```

**Size Limits:**
- ✅ Files up to 5MB (5,242,880 bytes)
- ❌ Files larger than 5MB (rejected with error)

### **Error Handling**

**File Too Large:**
```
Error: File too large
```

**Invalid File Type:**
```
Error: Only PNG and JPEG files are allowed
```

---

## 📡 API Documentation

### **Upload Files**

**Endpoint:** `POST /profile`

**Content-Type:** `multipart/form-data`

**Form Fields:**
- `profileImage` - Image file (PNG/JPEG, max 5MB)
- `coverImage` - Image file (PNG/JPEG, max 5MB)

**Success Response:**
- **Status:** 302 Found (Redirect)
- **Location:** `/`

**Error Responses:**

| Error | Status | Description |
|-------|--------|-------------|
| Invalid file type | 400 | File is not PNG or JPEG |
| File too large | 413 | File exceeds 5MB limit |
| No file selected | 400 | Required field is empty |

**Example cURL Request:**
```bash
curl -X POST http://localhost:5002/profile \
  -F "profileImage=@/path/to/profile.png" \
  -F "coverImage=@/path/to/cover.jpeg"
```

---

### **Homepage**

**Endpoint:** `GET /`

**Description:** Renders the upload form

**Response:**
- **Status:** 200 OK
- **Content-Type:** text/html
- **Template:** views/homepage.ejs

---

## 📸 Screenshots

<div align="center">
  <img src="./screenshots/upload-form.png" alt="File Upload Interface" width="800"/>
  <p><i>Simple and intuitive file upload form with multi-field support</i></p>
</div>

---

## 🔒 Security Best Practices

### **Implemented Security Features**

✅ **MIME Type Validation** - Prevents upload of malicious file types
✅ **File Size Limits** - Protects against DOS attacks
✅ **Filename Sanitization** - Timestamp-based naming prevents path traversal
✅ **Destination Control** - Files stored in designated directory only

### **Recommended Additional Security**

- [ ] **File Extension Validation** - Double-check file extensions
- [ ] **Virus Scanning** - Integrate antivirus for uploaded files
- [ ] **Rate Limiting** - Prevent abuse with express-rate-limit
- [ ] **Authentication** - Require user login before uploads
- [ ] **HTTPS** - Use SSL/TLS in production
- [ ] **Content Security Policy** - Prevent XSS attacks

### **Production Considerations**

```javascript
// Add to index.js for production
const rateLimit = require('express-rate-limit');

const uploadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 uploads per window
    message: 'Too many uploads, please try again later'
});

app.post('/profile', uploadLimiter, upload.fields([...]), ...);
```

---

## 🐛 Troubleshooting

### **Common Issues**

**Problem:** `uploads/` directory not created

**Solution:**
```javascript
// Check if directory exists, create if not
const fs = require('fs');
const dir = './uploads';

if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}
```

---

**Problem:** "File too large" error even with small files

**Solution:** Check your form's `enctype` attribute:
```html
<form method="POST" enctype="multipart/form-data">
```

---

**Problem:** Files not appearing in `uploads/` folder

**Solution:** Verify the destination path in multer config:
```javascript
destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Ensure this path is correct
}
```

---

**Problem:** Cannot read property 'files' of undefined

**Solution:** Ensure field names match in both form and multer config:
```javascript
// Form
<input name="profileImage" />

// Multer
upload.fields([{ name: 'profileImage', maxCount: 1 }])
```

---

## 🗺️ Roadmap

- [ ] **Multiple File Upload** - Support array of files per field
- [ ] **Image Preview** - Show thumbnails before upload
- [ ] **Drag & Drop** - Modern file upload interface
- [ ] **Progress Bar** - Real-time upload progress tracking
- [ ] **Cloud Storage** - Integration with AWS S3/Cloudinary
- [ ] **Image Optimization** - Auto-resize and compress images
- [ ] **File Management** - Admin panel to view/delete uploads
- [ ] **Database Integration** - Store file metadata in MongoDB
- [ ] **Authentication** - User-specific upload directories
- [ ] **API Endpoints** - RESTful API for file operations
- [ ] **Unit Tests** - Jest/Mocha test coverage
- [ ] **Docker Support** - Containerization for deployment

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Contact

**Dharam Dan**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/dharam-dan-2584bb258/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dharamdan01)

**Project Link:** [https://github.com/dharamdan01/nodejs-file-upload-multer](https://github.com/dharamdan01/nodejs-file-upload-multer)

---

<div align="center">

### ⭐ If you found this helpful, please consider giving it a star!

**Built with ❤️ using Node.js, Express, and Multer**

</div>