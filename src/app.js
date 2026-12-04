import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();

// Security Middleware
app.use(cors());
app.use(helmet());

// Body Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Logger Middleware
app.use(morgan('dev'));

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json(
    { 
    message: 'Welcome to the Prometheusx API Test Server!',
    success: true,
    timestamp: new Date().toISOString(),
    status: 'Running'
});


    
});

export default app;