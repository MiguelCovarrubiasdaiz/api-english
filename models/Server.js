const express = require('express');
const cors = require('cors');
const path = require("path");
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser')
require('dotenv').config();

const { connectDB } = require('../config/database');
const { initializeDatabase } = require('./index');

class Server {

    constructor() {
        this.app = express();
        this.port = process.env.PORT || 5000;

        this.paths = {
            auth: '/api/auth',
            calendar: '/api/calendar',
            progress: '/api/progress',
            vocabulary: '/api/vocabulary',
            diary: '/api/diary',
            practice: '/api/practice',
            stats: '/api/stats',
        }

        // Middlewares
        this.middlewares();

        // Connect to database
        this.connectDb();
    }

    middlewares() {

        this.app.set('trust proxy', 1);

        this.app.use(cookieParser())
        // CORS
        this.app.options("*", cors());
        this.app.use((req, res, next) => {
            res.header("Access-Control-Allow-Origin", "*");
            res.header(
                "Access-Control-Allow-Headers",
                "Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Allow-Request-Method"
            );
            res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
            res.header("Allow", "GET, POST, OPTIONS, PUT, DELETE");
            next();
        });

        // Rate limiting
        const limiter = rateLimit({
            windowMs: 15 * 60 * 1000, // 15 minutes
            max: 100 // limit each IP to 100 requests per windowMs
        });
        this.app.use(limiter);

        // Body parser
        this.app.use(express.json({ limit: "10mb" }));
        this.app.use(express.urlencoded({ limit: "10mb", extended: true }));

        // Routes
        this.routes();

        // Health check
        this.app.get('/health', (req, res) => {
            res.json({ status: 'OK', timestamp: new Date().toISOString() });
        });

        // Error handler
        this.app.use((err, req, res, next) => {
            console.error(err.stack);
            res.status(500).json({ error: 'Something went wrong!' });
        });

        // Public directory
        this.app.use(express.static(path.resolve(__dirname, "../public")));
    }

    async connectDb() {
        try {
            await connectDB();
            await initializeDatabase();
            console.log('Database connected and synchronized successfully');
        } catch (error) {
            console.error('Failed to connect to database:', error);
            throw error;
        }
    }

    routes() {
        this.app.use(this.paths.auth, require('../routes/auth'));
        this.app.use(this.paths.calendar, require('../routes/calendar'));
        this.app.use(this.paths.progress, require('../routes/progress'));
        this.app.use(this.paths.vocabulary, require('../routes/vocabulary'));
        this.app.use(this.paths.diary, require('../routes/diary'));
        this.app.use(this.paths.practice, require('../routes/practice'));
        this.app.use(this.paths.stats, require('../routes/stats'));
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log('Server running on port', this.port);
        });
    }
}

module.exports = Server;