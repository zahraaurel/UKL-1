"use client";
import { useState } from "react";

type Skill = { 
    name: string; 
    value: number; 
    desc: string; 
    filmUrl: string; 
};

export default function SkillPage() {
    const [skills, setSkills] = useState<Skill[]>([
        { name: "The Great Gatsby", value: 0, desc: "F Scott Fitzgerald", filmUrl: "https://assets.playbill.com/playbill-covers/The-Great-Gatsby-Playbill-2024-03-29_Web.jpg" },
        { name: "To Kill A Mockingbird", value: 0, desc: "Harper Lee", filmUrl: "https://www.boredpanda.com/blog/wp-content/uploads/2023/05/1200px-To_Kill_a_Mockingbird_first_edition_cover-6458c7801cff5__700.jpg" },
        { name: "1984", value: 0, desc: "George Orwell", filmUrl: "https://m.media-amazon.com/images/I/61NAx5pd6XL._AC_UF1000,1000_QL80_.jpg" },
        { name: "The Maze Runner", value: 0, desc: "James Dashner", filmUrl: "https://m.media-amazon.com/images/I/71Zr3L19wYL._SL1200_.jpg" },
    ]);

    const updateSkill = (index: number, newValue: number) => {
        const updated = [...skills];
        updated[index].value = newValue;
        setSkills(updated);
    };

    return (
        <div className="w-full h-full p-6 space-y-4">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-10">
                    Book List
                </h1>

                <div className="bg-white/80 border-[1.5px] border-gray-300 rounded-2xl shadow-[0_2px_8px_0_rgba(59,130,246,0.07)] px-1 py-2 overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead>
                            <tr className="text-left text-gray-600 font-semibold text-base border-b border-gray-200">
                                <th className="pl-6 py-4">Cover</th>
                                <th className="py-4">Title</th>
                                <th className="py-4">Author</th>
                                <th className="py-4 pr-6">Progress</th>
                            </tr>
                        </thead>
                        <tbody>
                        {skills.map((skill, i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-blue-50/40 group transition">
                                    {/* Cover image */}
                                <td className="pl-6 py-3 align-middle">
                                    <div className="w-24 h-40 rounded-xl overflow-hidden border border-gray-200 shadow group-hover:border-blue-400">
                                        <img 
                                            src={skill.filmUrl}
                                            alt={skill.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </td>
                                {/* Title */}
                                <td className="align-middle pr-2 font-bold text-blue-900 text-base py-3">{skill.name}</td>
                                {/* Author */}
                                <td className="align-middle pr-2 text-sm text-gray-700 py-3">{skill.desc}</td>
                                {/* Progress */}
                                <td className="align-middle pr-6 py-3 min-w-[180px]">
                                    <div className="flex items-center gap-2 w-full">
                                        <input
                                            type="range"
                                            min={0}
                                            max={2}
                                            value={skill.value}
                                            onChange={(e) => updateSkill(i, Number(e.target.value))}
                                            className="w-24 accent-blue-600"
                                            step={1}
                                            style={{
                                                background:
                                                    "linear-gradient(90deg, #3b82f6 0%, #1e40af 82%)",
                                                borderRadius: "9999px",
                                                height: 8,
                                            }}
                                        />
                                        <span className="text-blue-800 text-xs font-medium">
                                            {["First quarter", "First half", "Final quarter"][skill.value] }
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}