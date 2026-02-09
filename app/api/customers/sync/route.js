import { NextResponse } from "next/server";
import { upsertCustomers } from "@/lib/models/Customer";

const PUBLIC_API_URL = "https://jsonplaceholder.typicode.com/users";

// POST /api/customers/sync - fetch from public API & store in MongoDB
export async function POST() {
    try {
        const response = await fetch(PUBLIC_API_URL);
        if (!response.ok) {
            throw new Error("Failed to fetch from public API");
        }

        const users = await response.json();

        // transform to customer format
        const customers = users.map((user) => ({
            externalId: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            syncedAt: new Date(),
        }));

        // upsert customers (to handle duplicates)
        const result = await upsertCustomers(customers);

        return NextResponse.json({
            message: "Sync completed successfully",
            synced: customers.length,
            upsertedCount: result?.upsertedCount || 0,
            modifiedCount: result?.modifiedCount || 0,
        });
    } catch (error) {
        console.error("Error syncing customers:", error);
        return NextResponse.json(
            { error: "Failed to sync customers" },
            { status: 500 }
        );
    }
}
