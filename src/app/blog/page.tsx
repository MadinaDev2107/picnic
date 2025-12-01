"use client";

import { collection, getDocs } from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import { db } from "../firebase/firebase.config";
import { Blog } from "@/types";
import Image from "next/image";
import play from "../../../public/play-circle-02.png";
import Link from "next/link";

const Page = () => {
  const [blogs, setblogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchBlog = useCallback(async () => {
    try {
      setLoading(true);
      const q = collection(db, "blog");
      const snap = await getDocs(q);
      const data: Blog[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Blog, "id">),
      }));

      setblogs(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  return (
    <div>
      <div className="max-w-[892px] min-h-[152px] mx-auto text-center mt-[90px]">
        <h1 className="titleAloqa">Sayohat va Lager Blogi</h1>
        <p className="max-w-[648px] text-center mx-auto textAloqa textBlog divPro2 text-[#626262]">
          Sayohatni sevuvchilar uchun qiziqarli hikoyalar, foydali maslahatlar
          va lager hayoti haqida ko‘rsatmalar. Tabiatga yaqin bo‘lish va
          sayohatlaringizni unutilmas qilish uchun o‘z bilimlaringizni boyiting!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 max-w-[1220px] mx-auto px-4 mt-[90px] mb-[90px]">
        {blogs.length > 0 ? (
          blogs.map((b) => (
            <Link
              className="text-decoration-none"
              key={b.id}
              href={`/blog/${b.id}`}
            >
              <div className=" rounded-2xl hover:shadow-lg transition-shadow duration-300 p-2  cursor-pointer">
                {b.image && (
                  <div className="relative">
                    <div className="max-w-[370px] h-[250px] overflow-hidden rounded-xl">
                      <Image
                        src={b.image}
                        alt="nature"
                        width={370}
                        height={250}
                        className="object-cover w-full h-full"
                      />
                    </div>

                    <Image
                      src={play}
                      alt="Play video"
                      width={80}
                      height={80}
                      className="absolute top-[35%] left-[40%]"
                    />
                  </div>
                )}

                <h2
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    marginTop: "12px",
                  }}
                  className="font-bold text-start line-clamp-3 text-black"
                >
                  {b.title}
                </h2>

                <div className="border w-[201px] rounded-full">
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: "500",
                      marginTop: "12px",
                    }}
                    className=" text-black m-0 p-1 text-center"
                  >
                    Payshanba, 2024-yil 8-yanvar
                  </p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-gray-500 text-lg col-span-full">
            Bloglar yuklanmoqda...
          </p>
        )}
      </div>
    </div>
  );
};

export default Page;
