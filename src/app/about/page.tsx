import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "О проекте",
  description: "Описание PWA приложения",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-8">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">О проекте</h1>
        <div className="space-y-4 text-gray-700">
          <p>
            Это демонстрационное PWA (Progressive Web App) приложение, созданное с использованием Next.js и TypeScript.
          </p>
          <p>
            Основные возможности:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Автономная работа без подключения к интернету</li>
            <li>Установка на домашний экран мобильных устройств</li>
            <li>Доступ через браузер на любой платформе</li>
            <li>Современный интерфейс с использованием Tailwind CSS</li>
          </ul>
          <p>
            Приложение использует Service Worker для кеширования ресурсов, что позволяет ему работать даже при отсутствии сети.
          </p>
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 inline-block"
          >
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}
