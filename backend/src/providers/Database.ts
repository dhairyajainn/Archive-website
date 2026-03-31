import mongoose from 'mongoose'
import bluebird from 'bluebird'

import Locals from './Locals'
import Log from '../middlewares/Log'
import { CallbackError } from 'mongoose'
import cachegoose from 'recachegoose'

export class Database {
  // Initialize your database pool
  public static init(): void {
    // Try multiple MongoDB connections with fallback
    const primaryDsn = "mongodb://admin:betbhaiAdmin123@72.61.18.12:27017/infa?replicaSet=rs0&authSource=admin"
    // const primaryDsn = "mongodb+srv://developmentinfayou_db_user:X1O0PcnewGMLWkxN@cluster0.e6ybref.mongodb.net/infa?retryWrites=true&w=majority&appName=Cluster0&tlsAllowInvalidCertificates=true"
    
    // Fallback to alternative MongoDB if Atlas fails
    const fallbackDsn = "mongodb://admin:betbhaiAdmin123@72.61.18.12:27017/infa?replicaSet=rs0&authSource=admin"
    
    // Use environment variable if available
    let finalDsn = process.env.MONGOOSE_URL || primaryDsn
    
    // In production, try Atlas first, then fallback
    if (process.env.NODE_ENV === 'production') {
      finalDsn = primaryDsn
    }

    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useFindAndModify: false,
      retryWrites: false,
      useCreateIndex: true,
    }
    ;(<any>mongoose).Promise = bluebird

    //mongoose.set('useCreateIndex', true);
    // this.redisCache()
    
    mongoose.connect(finalDsn, options, (error: CallbackError) => {
      if (error) {
        Log.info('Failed to connect to primary Mongo server, trying fallback...')
        console.log('Primary DB Error:', error.message)
        
        // Try fallback connection
        mongoose.connect(fallbackDsn, options, (fallbackError: CallbackError) => {
          if (fallbackError) {
            Log.info('Failed to connect to fallback Mongo server!!')
            console.log('Fallback DB Error:', fallbackError.message)
            throw fallbackError
          } else {
            Log.info('✓ Connected to FALLBACK mongo server at: ' + fallbackDsn)
          }
        })
      } else {
        Log.info('✓ Connected to PRIMARY mongo server at: ' + finalDsn)
      }
    })
  }

  public static redisCache = () => {
    cachegoose(mongoose, {
      engine: 'redis',
      port: +process.env.REDIS_QUEUE_PORT!,
      host: process.env.REDIS_QUEUE_HOST,
    })
  }

  public static getInstance = () => {
    return mongoose.connection
  }
}

export default mongoose
