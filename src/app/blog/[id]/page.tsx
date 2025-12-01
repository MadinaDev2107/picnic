"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { db } from "@/app/firebase/firebase.config";
import { Blog } from "@/types";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) return;

      const docRef = doc(db, "blog", id as string);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        setBlog({ ...(snap.data() as Blog), id: snap.id });
      }
    };

    fetchBlog();
  }, [id]);

  if (!blog) {
    return (
      <p className="text-center mt-10 text-gray-600">⏳ Blog yuklanmoqda...</p>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto py-10 px-4 md:px-6">
      <Link href="/blog" className="inline-block mb-4">
        <FaArrowLeft className="text-2xl cursor-pointer hover:text-gray-700 transition" />
      </Link>

      <div className="flex flex-col md:flex-row gap-6">
        {blog.image && (
          <div className="w-full md:w-1/3 h-[300px] md:h-[400px] overflow-hidden rounded-xl">
            <Image
              src={blog.image}
              alt={blog.title}
              width={500}
              height={400}
              className="object-cover w-full h-full"
            />
          </div>
        )}

        <div className="w-full md:w-2/3">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{blog.title}</h1>
          <p className="text-gray-500 mb-6">
            Muallif: <b>{blog.author || "Admin"}</b>
          </p>
          <p className="mt-4 text-base md:text-lg leading-relaxed whitespace-pre-line">
            {blog.description}
          </p>
          <div className=" mt-24 border w-[231px] rounded-full">
            <p
              style={{
                fontSize: "15px",
                fontWeight: "500",
                marginTop: "12px",
              }}
              className=" text-black m-0 p-1 text-center"
            >
              Payshanba, 2024-yil 8-yanvar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
