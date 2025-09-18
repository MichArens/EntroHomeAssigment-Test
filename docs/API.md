# API Documentation

## User Endpoints

### GET /users
Get all users

### POST /users
Create a new user

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com"
}
```

## File Endpoints

### GET /files
List all files

### POST /files/upload
Upload a new file

**Request Body:**
```json
{
  "name": "document.pdf",
  "size": 2048000,
  "userId": 101
}
```

