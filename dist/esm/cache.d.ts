import { MongoClient, MongoClientOptions } from "mongodb";
import { Redis, RedisOptions } from "ioredis";
export interface ICache {
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: object, ttl: number): Promise<string>;
    flush(): Promise<string>;
}
export declare class MongoCache implements ICache {
    readonly client: MongoClient;
    readonly dbName: string;
    readonly collectionName: string;
    readonly keyIndexName: string;
    readonly ttlIndexName: string;
    private _connectPromise;
    private _db;
    private _collection;
    constructor(url: string, options?: MongoClientOptions | undefined);
    private initDatabase;
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: object, ttl: number): Promise<"OK" | "Error">;
    flush(): Promise<string>;
}
export declare class RedisCache implements ICache {
    readonly client: Redis;
    readonly keyPrefix: string;
    constructor(redisClientOpts: RedisOptions | string);
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: object, ttl: number): Promise<string>;
    flush(): Promise<string>;
}
export declare class MemoryCache implements ICache {
    cache: {
        [key: string]: {
            expires: number;
            value: object;
        };
    };
    constructor();
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: object, ttl: number): Promise<"OK">;
    flush(): Promise<string>;
}
