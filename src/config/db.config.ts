import { dbConfig } from "./env"

const Config = {
    development: {
        username: dbConfig.DB_USER,
        password: dbConfig.DB_PASSWORD,
        database: dbConfig.DB_NAME,
        host: dbConfig.DB_HOST,
        dialect: "mysql",
        // Required for local non-TLS MySQL 8+ caching_sha2_password; use ssl/serverPublicKey in production.
        dialectOptions: {
            allowPublicKeyRetrieval: true,
        },
    }
};

export = Config;