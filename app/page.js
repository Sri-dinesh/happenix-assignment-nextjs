"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState("");

  // fetch customers from database
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/customers");
      const data = await res.json();
      setCustomers(data.customers || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
      setMessage("Failed to fetch customers");
    } finally {
      setLoading(false);
    }
  };

  // sync customers from public API to database
  const syncCustomers = async () => {
    try {
      setSyncing(true);
      setMessage("");
      const res = await fetch("/api/customers/sync", { method: "POST" });
      const data = await res.json();
      setMessage(`Synced ${data.synced} customers successfully!`);
      await fetchCustomers();
    } catch (error) {
      console.error("Error syncing customers:", error);
      setMessage("Failed to sync customers");
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Customer Directory</h1>

      <div className={styles.actions}>
        <button
          onClick={syncCustomers}
          disabled={syncing}
          className={styles.syncButton}
        >
          {syncing ? "Syncing..." : "Sync from API"}
        </button>
        {message && <p className={styles.message}>{message}</p>}
      </div>

      {loading ? (
        <p className={styles.loading}>Loading customers...</p>
      ) : customers.length === 0 ? (
        <p className={styles.empty}>
          No customers found. Click "Sync from API" to fetch data.
        </p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer._id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
