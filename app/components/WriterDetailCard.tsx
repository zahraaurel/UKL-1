import Image from "next/image";
import { Writer } from "../components/data/writers";

export default function WriterDetailCard({ writer }: { writer: Writer }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-2xl">

      {/* Header Avatar & Info */}
      <div className="flex items-center gap-4 border-b pb-4">
        <Image
          src={writer.avatarUrl}
          alt={writer.name}
          width={70}
          height={70}
          unoptimized
          className="rounded-full"
        />

        <div>
          <h2 className="text-xl font-semibold">{writer.name}</h2>
          <p className="text-gray-500 text-sm">
            {writer.followers.toLocaleString()} followers
          </p>
        </div>
      </div>

      {/* Bio Section */}
      <p className="mt-4 text-gray-700 leading-relaxed">
        {writer.bio}
      </p>
    </div>
  );
}
