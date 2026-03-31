"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Database = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const bluebird_1 = __importDefault(require("bluebird"));
const Log_1 = __importDefault(require("../middlewares/Log"));
const recachegoose_1 = __importDefault(require("recachegoose"));
class Database {
    // Initialize your database pool
    static init() {
        // Try multiple MongoDB connections with fallback
        const primaryDsn = "mongodb+srv://developmentinfayou_db_user:X1O0PcnewGMLWkxN@cluster0.e6ybref.mongodb.net/infa?retryWrites=true&w=majority&appName=Cluster0&tlsAllowInvalidCertificates=true";
        // Fallback to alternative MongoDB if Atlas fails
        const fallbackDsn = "mongodb://admin:betbhaiAdmin123@72.61.18.12:27017/infa?replicaSet=rs0&authSource=admin";
        // Use environment variable if available
        let finalDsn = process.env.MONGOOSE_URL || primaryDsn;
        // In production, try Atlas first, then fallback
        if (process.env.NODE_ENV === 'production') {
            finalDsn = primaryDsn;
        }
        const options = {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            useFindAndModify: false,
            retryWrites: false,
            useCreateIndex: true,
        };
        mongoose_1.default.Promise = bluebird_1.default;
        //mongoose.set('useCreateIndex', true);
        this.redisCache();
        mongoose_1.default.connect(finalDsn, options, (error) => {
            if (error) {
                Log_1.default.info('Failed to connect to primary Mongo server, trying fallback...');
                console.log('Primary DB Error:', error.message);
                // Try fallback connection
                mongoose_1.default.connect(fallbackDsn, options, (fallbackError) => {
                    if (fallbackError) {
                        Log_1.default.info('Failed to connect to fallback Mongo server!!');
                        console.log('Fallback DB Error:', fallbackError.message);
                        throw fallbackError;
                    }
                    else {
                        Log_1.default.info('✓ Connected to FALLBACK mongo server at: ' + fallbackDsn);
                    }
                });
            }
            else {
                Log_1.default.info('✓ Connected to PRIMARY mongo server at: ' + finalDsn);
            }
        });
    }
}
exports.Database = Database;
Database.redisCache = () => {
    (0, recachegoose_1.default)(mongoose_1.default, {
        engine: 'redis',
        port: +process.env.REDIS_QUEUE_PORT,
        host: process.env.REDIS_QUEUE_HOST,
    });
};
Database.getInstance = () => {
    return mongoose_1.default.connection;
};
exports.default = mongoose_1.default;
//# sourceMappingURL=Database.js.map