// old code 

// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const petRouter = require('./Routes/PetRoute')
// const AdoptFormRoute = require('./Routes/AdoptFormRoute')
// const cors = require('cors');
// const path = require('path');
// const userRouter = require('./Routes/UserRoute')
// const OtpRouter = require('./Routes/OtpRoute')
// const requireAuth = require('./Middleware/requireAuth')
// const DashboardRouter = require('./Routes/DashboardRoute')
// const aiRouter = require('./Routes/AiRoute'); // Add with your other imports


// const app = express();

// app.use(cors());

// app.use('/images', express.static(path.join(__dirname, 'images')));

// app.use(express.json());

// app.use(express.urlencoded({ extended: true }));

// app.use('/api', OtpRouter)
// app.use(userRouter)
// app.use('/dashboard', DashboardRouter)
// app.use(requireAuth)
// app.use(petRouter)
// app.use('/form', AdoptFormRoute)
// app.use('/ai', aiRouter); // <-- Protected endpoint: POST http://localhost:4000/ai/match

// mongoose.connect(process.env.mongooseURL)
//     .then(() => {
//         console.log('Connected to DB');
//         const PORT = 4000;
//         app.listen(PORT, () => {
//             console.log(`Listening on port ${PORT}`)
//         })
//     })
//     .catch((err) => {
//         console.error(err);
//     })


require('dotenv').config();  // Shorthand (one-liner — commonly used) 
const express = require('express');
const cors = require('cors');
const path = require('path');

// Database
const connectDB = require('./database/dbconnect');

// Middleware
const requireAuth = require('./Middleware/requireAuth');

// Routes
const OtpRouter = require('./Routes/OtpRoute');
const userRouter = require('./Routes/UserRoute');
const DashboardRouter = require('./Routes/DashboardRoute');
const petRouter = require('./Routes/PetRoute');
const AdoptFormRoute = require('./Routes/AdoptFormRoute');
const aiRouter = require('./Routes/AiRoute');

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/images', express.static(path.join(__dirname, 'images')));

// Public Routes (Login ke bina chalenge)
app.use('/api', OtpRouter);
app.use(userRouter);
app.use('/dashboard', DashboardRouter);

// Auth Middleware (Iske neeche ke saare routes protected hain) Global Middleware
app.use(requireAuth);

// Protected Routes
app.use(petRouter);
app.use('/form', AdoptFormRoute);
app.use('/ai', aiRouter);

// Server Start (Pehle DB connect hoga, phir server listen karega)
const PORT = process.env.PORT || 4000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Listening on port ${PORT}`);
    });
};

startServer();

// For Middleware understanding
//(Note: Sirf tab jab requireAuth se upar app.use(requireAuth) global lagaya gaya ho. 
// Agar kisi single route mein beech mein lagao — jaise router.put('/update', requireAuth, updateUser) — to sirf wahi route protect hota hai.)