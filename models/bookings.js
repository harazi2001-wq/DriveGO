const db = require("../util/database");

module.exports = class Booking {

    constructor(carId, customerName, status) {
        this.carId = carId;
        this.customerName = customerName;
        this.status = status;
    }

    async save() {
        const [result] = await db.execute(
            "INSERT INTO bookings (carId, customerName, status) VALUES (?, ?, ?)",
            [this.carId, this.customerName, this.status]
        );

        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute(
            "SELECT * FROM bookings"
        );

        return rows;
    }

    static async getSummary() {
        const [rows] = await db.execute(
            "SELECT status, COUNT(*) AS total FROM bookings GROUP BY status"
        );

        return rows;
    }
};