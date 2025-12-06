import WriterItem from "../components/WriterItem";
import { writers } from "../components/data/writers";

export default function WritersPage() {
  return (
    <main className="w-full h-full p-6">
      <h1 className="text-2xl font-bold mb-6">Writers</h1>

      <div className="space-y-4">
        {writers.map((writer) => (
          <WriterItem key={writer.id} writer={writer} />
        ))}
      </div>
    </main>
  );
}
