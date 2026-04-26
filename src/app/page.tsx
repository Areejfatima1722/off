"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const bgImage =
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da";

  return (
    <div className="bg-white text-black-800 min-h-screen">
      <nav className="flex justify-between p-4 bg-orange-500 text-white">
        <h1>Shop</h1>
        <div className="space-x-4">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {page === "home" && (
        <div
          className="h-[70vh] flex flex-col justify-center items-center bg-cover"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <h1 className="text-4xl font-bold">Shop Now</h1>
          <p>Best deals available</p>
        </div>
      )}

      {page === "about" && (
        <div className="p-6 text-center">
          <p>We sell quality products</p>
        </div>
      )}

      {page === "contact" && (
        <div className="p-6 text-center">
          <p>af172256@gmail.com</p>
        </div>
      )}

      <footer className="text-center p-4 bg-orange-500 text-white">
        © 2026
      </footer>
    </div>
  );
}