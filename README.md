# File Management Backend API

## Overview
This project is a File Management Backend API built using Node.js, Express.js, MongoDB Atlas, and JWT Authentication.

Users can:
- Register and Login
- Upload Files
- View Files
- Update Files
- Delete Files
- Access Protected Routes

---

# Features Implemented
- User Signup API
- User Login API
- JWT Authentication
- Role-Based Authorization
- Password Encryption using bcrypt
- Email Validation
- File Upload using Multer
- CRUD Operations for Files
- MongoDB Atlas Database Connection

---

# Packages Installed


npm install express
npm install mongoose
npm install bcrypt
npm install jsonwebtoken
npm install dotenv
npm install multer
npm install nodemon

#postman apis created
User:
login=http://localhost:3000/api/login
signup=http://localhost:3000/api/signup

fileCRUD operations 
getFile=http://localhost:3000/api/files
getSingleFile=http://localhost:3000/api/files/:id
deleteFile=http://localhost:3000/api/files/:id
updateFile=http://localhost:3000/api/files/:id
postFile=http://localhost:3000/api/files