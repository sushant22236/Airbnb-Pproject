import { Sequelize } from 'sequelize';
import { dbConfig } from '../../config/env';

const sequelize = new Sequelize({
    dialect: "mysql",
    host: dbConfig.DB_HOST,
    username: dbConfig.DB_USER,
    password: dbConfig.DB_PASSWORD,
    database: dbConfig.DB_NAME,
    // Required for local non-TLS MySQL 8+ caching_sha2_password; use ssl/serverPublicKey in production.
    dialectOptions: {
        allowPublicKeyRetrieval: true,
    },
    logging: console.log,
});

export default sequelize;