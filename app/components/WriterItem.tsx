"use client";

import Link from "next/link";
import { useState } from "react";
import { Writer } from "../components/data/writers";

export default function WriterItem({ writer }: { writer: Writer }) {
  const [follow, setFollow] = useState(false);

  return (
    <div className="flex gap-4 p-4 border rounded-xl items-center shadow bg-white">

      {/* Avatar */}
      <img
        src={writer.avatarUrl}
        className="w-20 h-20 rounded-full object-cover"
      />

      {/* Text Section */}
      <div className="flex-1">
        
        <Link
          href={`/Writers/${writer.id }`}
         

          className="text-xl font-bold hover:underline cursor-pointer"
        >
          {writer.name}
        </Link>

        <p className="text-sm text-gray-600 mt-1">{writer.bio}</p>
        <p className="text-sm mt-1 font-semibold">
          Followers: {writer.followers}
        </p>
      </div>

      {/* Follow Button */}
      <button
        onClick={() => setFollow(!follow)}
        className={`px-4 py-2 rounded-xl font-semibold transition ${
          follow ? "bg-green-500" : "bg-blue-500"
        } text-white`}
      >
        {follow ? "Following" : "Follow"}
      </button>
    </div>
  );
}
