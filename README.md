# School ID Card Management System

A complete MERN stack application for managing school student ID cards with generation, printing, and bulk upload capabilities.

## Features

- **Admin Authentication**: Secure JWT-based login system
- **Student Management**: Add, edit, delete, and view student records
- **ID Card Generator**: Live preview with multiple templates and PDF download
- **Bulk Upload**: Excel file upload for importing multiple students
- **Dashboard**: Modern admin interface with sidebar navigation
- **Image Upload**: Photo upload with cropping functionality
- **Print Ready**: CR80 size cards optimized for printing
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- html2canvas
- jsPDF
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer (file uploads)
- xlsx (Excel processing)
- bcryptjs

## Project Structure

```
school-id-card-management-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── pages/          # Page components
│   │   │   ├── dashboard/  # Dashboard pages
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env               # Environment variables
└── package.json           # Root package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
npm run install-server

# Install client dependencies
npm run install-client
```

### 2. Environment Setup

Create `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017/school-id-cards
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# For local MongoDB
mongod

# Or use MongoDB Compass/Atlas for cloud database
```

### 4. Create Admin User

Start the server and create an initial admin user:

```bash
npm run dev-server
```

Then make a POST request to `/api/auth/register`:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

### 5. Start Development Servers

```bash
# Terminal 1: Start backend server
npm run dev-server

# Terminal 2: Start frontend development server
npm run dev-client
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Usage

### Admin Login
- Navigate to `/login`
- Use credentials: `admin` / `admin123`

### Dashboard Features

1. **Dashboard Home**: Overview with statistics
2. **Students**: Manage student records (CRUD operations)
3. **ID Generator**: Generate and download ID cards
4. **Bulk Upload**: Import students from Excel files

### ID Card Generation

1. Select a student from the list
2. Customize school information
3. Choose from 3 different templates
4. Preview the card in real-time
5. Download single cards as PNG or bulk as PDF

### Bulk Upload

1. Download the Excel template
2. Fill in student data following the format
3. Upload the .xlsx file
4. Students will be automatically added to the database

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register admin (initial setup)

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Add new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `POST /api/students/bulk-upload` - Bulk upload from Excel

## Deployment

### Backend Deployment (Railway/Render)
1. Push server code to GitHub
2. Connect to Railway or Render
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build the client: `npm run build-client`
2. Deploy the `client/dist` folder
3. Set API base URL to deployed backend

### Environment Variables for Production
```env
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
NODE_ENV=production
```

## Excel Template Format

The bulk upload expects Excel files with these columns:

| Column | Required | Format | Example |
|--------|----------|--------|---------|
| Name | Yes | Text | John Doe |
| Father | Yes | Text | Robert Doe |
| Mother | No | Text | Jane Doe |
| Class | Yes | Text | 10A |
| DOB | Yes | Date | 2005-05-15 |
| Blood | No | Text | O+ |
| Address | Yes | Text | 123 Main St, City |
| Mobile | Yes | Text | 9876543210 |
| Photo | No | URL | https://... |

## Print Specifications

- **Size**: CR80 (85.6mm × 54mm)
- **Resolution**: High DPI (300+)
- **Format**: PNG for single cards, PDF for bulk
- **Orientation**: Portrait

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue on GitHub.