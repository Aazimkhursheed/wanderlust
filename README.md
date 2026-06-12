# Wanderlust 🏡

A full-stack vacation rental and property listing platform inspired by Airbnb. Users can explore accommodations, create property listings, upload images, manage listings, and share reviews. The application provides secure authentication, location-based listings, and an intuitive user experience.

## 🚀 Features

### User Authentication

* Secure user registration and login
* Password hashing using Passport.js
* Session-based authentication
* Protected routes for authorized users

### Property Listings

* Create new property listings
* View all available listings
* Edit existing listings
* Delete listings
* Upload listing images

### Reviews & Ratings

* Add reviews for properties
* Delete reviews
* View reviews from other users

### Location Integration

* Interactive maps for property locations
* Geocoding support
* Display property locations visually

### Authorization

* Only listing owners can edit or delete their listings
* Only review authors can delete their reviews

### Error Handling

* Custom error handling middleware
* Validation for user inputs
* Flash messages for success and error notifications

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* Bootstrap
* EJS Templates

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose ODM

### Authentication

* Passport.js
* Passport Local Strategy
* Express Session

### Additional Tools

* Cloudinary (Image Storage)
* Multer (File Uploads)
* Mapbox API (Maps & Geocoding)
* Connect Flash
* Joi Validation

---

## 📂 Project Structure

```
Wanderlust/
│
├── models/
├── routes/
├── controllers/
├── views/
├── public/
├── middleware.js
├── cloudConfig.js
├── app.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/Aazimkhursheed/wanderlust.git
cd wanderlust
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file in the root directory:

```env
CLOUD_NAME=your_cloud_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRET=your_api_secret

MAP_TOKEN=your_mapbox_token

DB_URL=your_mongodb_connection_string

SECRET=session_secret
```

### Run the Application

```bash
npm start
```

or

```bash
node app.js
```

Application will run on:

```
http://localhost:3000
```

---

## 📸 Key Functionalities

### Authentication

* Sign Up
* Login
* Logout

### Listing Management

* Add Property
* Edit Property
* Delete Property
* View Property Details

### Review System

* Add Reviews
* Delete Reviews
* Property Ratings

### Image Upload

* Upload property images using Cloudinary

### Maps

* Location visualization using Mapbox

---

## 🔒 Security Features

* Password Hashing
* Session Authentication
* Authorization Middleware
* Route Protection
* Input Validation
* Error Handling

---

## 🎯 Learning Outcomes

This project helped in understanding:

* RESTful Routing
* MVC Architecture
* Authentication & Authorization
* CRUD Operations
* File Upload Handling
* Cloud Storage Integration
* Geolocation & Maps Integration
* MongoDB Data Modeling
* Full-Stack Web Development

---

## 👨‍💻 Author

**Aazim Khursheed**

* GitHub: https://github.com/Aazimkhursheed
* LinkedIn: https://linkedin.com/in/aazim-khursheed-203304294

---

## 📜 License

This project is developed for educational and learning purposes.
