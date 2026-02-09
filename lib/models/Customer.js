import clientPromise from "../db";

const DB_NAME = "happenix";
const COLLECTION_NAME = "customers";

// get customers collection
export async function getCustomersCollection() {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    return db.collection(COLLECTION_NAME);
}

// get all customers from database
export async function getAllCustomers() {
    const collection = await getCustomersCollection();
    return collection.find({}).toArray();
}

// insert customers with duplicate handling based on externalId
export async function upsertCustomers(customers) {
    const collection = await getCustomersCollection();
    const operations = customers.map((customer) => ({
        updateOne: {
            filter: { externalId: customer.externalId },
            update: { $set: customer },
            upsert: true,
        },
    }));

    if (operations.length > 0) {
        return collection.bulkWrite(operations);
    }
    return null;
}
