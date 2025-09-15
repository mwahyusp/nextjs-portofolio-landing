import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Head from "next/head";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <Head>
        <title>Portofolio Saya</title>
        <meta
          name="description"
          content="Portofolio pribadi menggunakan Next.js"
        />
      </Head>
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-3xl text-gray-700 font-bold text-center mb-4">
          Portofolio Saya
        </h1>
        <p className="text-gray-700 mb-4">
          Halo, saya Mohammad Wahyu Sanusi Putra! Saya seorang pemula di dunia
          pengembangan web.
        </p>
        <h2 className="text-xl text-gray-700 font-semibold mb-2">
          Proyek Saya
        </h2>
        <ul className="text-gray-700 list-disc pl-5">
          <li>Proyek 1: Website Portofolio</li>
          <li>Proyek 2: Aplikasi To-Do List</li>
        </ul>
      </div>
    </div>
  );
}
