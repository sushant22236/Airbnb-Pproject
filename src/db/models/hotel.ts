import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import sequelize from './sequelize';

// order of InferAttributes & InferCreationAttributes is important.
class Hotel extends Model<InferAttributes<Hotel>, InferCreationAttributes<Hotel>> {
    declare id: CreationOptional<number>;
    declare name: string;
    declare address: string;
    declare location: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
    declare deletedAt: CreationOptional<Date | null>;
    declare rating?: number;
    declare ratingCount?: number;
}

Hotel.init({
    id: {
        type: "INTEGER",
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: "STRING",
        allowNull: false,
    },
    address: {
        type: "STRING",
        allowNull: false,
    },
    location: {
        type: "STRING",
        allowNull: false,
    },
    createdAt: {
        type: "DATE",
        field: "createdAt",
    },
    updatedAt: {
        type: "DATE",
        field: "updatedAt",
    },
    deletedAt: {
        type: "DATE",
        field: "deletedAt",
    },
    rating: {
        type: "FLOAT",
        defaultValue: null,
    },
    ratingCount: {
        type: "INTEGER",
        defaultValue: null,
    }
}, {
    tableName: "hotels",
    sequelize: sequelize,
    underscored: true,
    timestamps: true
})

export default Hotel