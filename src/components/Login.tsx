"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface User {
  username: string;
  password: string;
}

interface DbData {
  users: User[];
}

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/db.json");
      const data: DbData = await response.json();

      const user = data.users.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        setIsLoggedIn(true);
      } else {
        setError("Неверный логин или пароль");
      }
    } catch (err) {
      setError("Ошибка при проверке данных");
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 flex justify-center items-center z-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
      </div>
    );
  }

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold mb-4">
            Добро пожаловать, {username}!
          </h2>
          <p className="mb-6">Вы успешно вошли в систему.</p>
          <Link
            href="/about"
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 inline-block"
          >
            О проекте
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
        <img src="/logo.svg" alt="Logo" className="w-20 h-20 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-6">Вход</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Логин"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Войти
          </button>
        </form>
        {error && <p className="text-red-500 mt-4">{error}</p>}
      </div>
    </div>
  );
};

export default Login;
