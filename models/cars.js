const db = require("../util/database");

module.exports = class Car {

    constructor(brand, model, year, pricePerDay, available) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.pricePerDay = pricePerDay;
        this.available = available;
    }

    async save() {
        const [result] = await db.execute(
            "INSERT INTO cars (brand, model, year, pricePerDay, available) VALUES (?, ?, ?, ?, ?)",
            [this.brand, this.model, this.year, this.pricePerDay, this.available]
        );

        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute(
            "SELECT * FROM cars"
        );

        return rows;
    }

    static async getAvailable() {
        const [rows] = await db.execute(
            "SELECT * FROM cars WHERE available = TRUE"
        );

        return rows;
    }
};