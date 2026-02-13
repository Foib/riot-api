"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryCache = exports.RedisCache = exports.MongoCache = void 0;
const mongodb_1 = require("mongodb");
const ioredis_1 = require("ioredis");
class MongoCache {
    constructor(url, options) {
        this.dbName = "riot-api";
        this.collectionName = "cache";
        this.keyIndexName = "riot-api-cache-key-index";
        this.ttlIndexName = "riot-api-cache-ttl-index";
        this._db = null;
        this._collection = null;
        this.client = new mongodb_1.MongoClient(url, options);
        this._connectPromise = this.client
            .connect()
            .then(() => this.initDatabase());
    }
    async initDatabase() {
        const dbList = await this.client.db().admin().listDatabases();
        if (!dbList.databases.some((db) => db.name === this.dbName)) {
            this.client.db(this.dbName);
        }
        this._db = this.client.db(this.dbName);
        const collections = await this._db.listCollections().toArray();
        if (!collections.some((col) => col.name === this.collectionName)) {
            await this._db.createCollection(this.collectionName);
        }
        this._collection = this._db.collection(this.collectionName);
        const indexes = await this._collection.indexes();
        if (!indexes.some((index) => index.name === this.keyIndexName)) {
            await this._collection.createIndex({ key: 1 }, { unique: true, name: this.keyIndexName });
        }
        if (!indexes.some((index) => index.name === this.ttlIndexName)) {
            await this._collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: this.ttlIndexName });
        }
    }
    async get(key) {
        await this._connectPromise;
        if (!this._collection)
            throw new Error("MongoDB collection not initialized");
        const document = (await this._collection.findOne({ key }));
        if (!document)
            return null;
        return document.value;
    }
    async set(key, value, ttl) {
        await this._connectPromise;
        if (!this._collection)
            throw new Error("MongoDB collection not initialized");
        let expiresAt = null;
        if (ttl) {
            expiresAt = new Date(Date.now() + ttl);
        }
        const result = await this._collection.updateOne({ key }, { $set: { value, key, expiresAt } }, { upsert: true });
        return result.acknowledged ? "OK" : "Error";
    }
    async flush() {
        await this._connectPromise;
        if (!this._collection)
            throw new Error("MongoDB collection not initialized");
        await this._collection.deleteMany({});
        return "OK";
    }
}
exports.MongoCache = MongoCache;
class RedisCache {
    constructor(redisClientOpts) {
        this.keyPrefix = "fm-riot-api-";
        this.client = new ioredis_1.Redis(redisClientOpts);
    }
    async get(key) {
        const payload = await this.client.get(this.keyPrefix + key);
        return payload ? JSON.parse(payload) : null;
    }
    async set(key, value, ttl) {
        return await this.client.setex(this.keyPrefix + key, ttl / 1000, JSON.stringify(value));
    }
    async flush() {
        return this.client.flushdb();
    }
}
exports.RedisCache = RedisCache;
class MemoryCache {
    constructor() {
        this.cache = {};
    }
    async get(key) {
        if (!this.cache[key])
            return null;
        if (Date.now() > this.cache[key].expires) {
            delete this.cache[key];
            return null;
        }
        return this.cache[key].value;
    }
    async set(key, value, ttl) {
        this.cache[key] = {
            expires: ttl ? Date.now() + ttl : 0,
            value,
        };
        return "OK";
    }
    async flush() {
        this.cache = {};
        return "OK";
    }
}
exports.MemoryCache = MemoryCache;
