// src/components/PropertyForm.tsx
"use client";

import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";

export default function PropertyForm() {
  const [title, setTitle] = useState("");
  const [rent, setRent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    setLoading(true);
    try {
      await addDoc(collection(db, "properties"), {
        title,
        rent: Number(rent),
        ownerId: auth.currentUser.uid,
        status: "available",
        createdAt: new Date(),
      });
      alert("Property added!");
      setTitle("");
      setRent("");
    } catch (error) {
      console.error(error);
      alert("Error adding property");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Property Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full"
        required
      />
      <input
        type="number"
        placeholder="Monthly Rent"
        value={rent}
        onChange={(e) => setRent(e.target.value)}
        className="border p-2 w-full"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Adding..." : "Add Property"}
      </button>
    </form>
  );
}