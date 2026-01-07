import sequelize from "./db.js";

export const connectToDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log("Successfully connected to the database");
    } catch {
        console.error("Error with connecting to the database");
    }
};