"use client"
import { ReactNode, useState } from "react"
import { menuItem } from "./menu"
import Link from "next/link"
import { usePathname } from "next/navigation"

type Props = {
    children: ReactNode
}

const MainTemplate = (props: Props) => {
    const [isShow, setIsShow] = useState<boolean>(false)
    const currentAddress = usePathname()

    return (
        <div className="min-h-screen bg-linear-to-b from-blue-200 via-blue-300 to-blue-500 text-blue-900 antialiased flex flex-col">

            <div className="pointer-events-none fixed inset-0 -z-10">
                <svg className="w-full h-full opacity-20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="g" cx="30%" cy="10%">
                            <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#g)" />
                </svg>
            </div>

            {/* sidebar */}
            <aside className={`fixed top-0 left-0 h-full w-80 p-6 bg-white/80 backdrop-blur-md shadow-2xl rounded-r-3xl transform transition-transform duration-300 ${isShow ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex items-start justify-between gap-2">
                    <button aria-label="Open menu" type="button" onClick={() => setIsShow(true)} className="p-2 rounded-md bg-white/70 shadow-md hover:scale-105 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5M3.75 12h16.5M3.75 18.75h16.5" />
                        </svg>
                    </button>
                    <button aria-label="Close menu" onClick={() => setIsShow(false)} className="text-blue-600 bg-blue-50 rounded-full w-9 h-9 flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                        ×
                    </button>
                </div>

                <nav className="mt-6 flex flex-col gap-3">
                    {menuItem.map((menu, index) => {
                        const active = currentAddress === menu.destination
                        return (
                            <Link href={menu.destination} key={`menu-${index}`} aria-current={active ? "page" : undefined}>
                                <button
                                    type="button"
                                    className={`w-full text-left px-4 py-2 rounded-2xl font-semibold flex items-center gap-3 transition-all ${active
                                        ? "bg-white text-blue-600 shadow-[0_8px_30px_rgba(47,91,216,0.15)] scale-[1.01]"
                                        : "bg-blue-50 text-blue-700 hover:translate-x-1 hover:shadow-md hover:bg-blue-100"}`}>
                                    <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full text-blue-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 21s-7-4.686-9.071-7.028C-1.333 9.667 3.2 3 8.5 5.5 10.778 6.662 12 9 12 9s1.222-2.338 3.5-3.5C20.8 3 26.333 9.667 21.071 13.972 19 16.314 12 21 12 21z" />
                                        </svg>
                                    </span>
                        
                        
                        
                                    <span>{menu.label}</span>
                                </button>
                            </Link>
                        )
                    })}
                </nav>

                <div className="mt-auto pt-6">
                    <div className="text-xs text-blue-500/80">Need help?</div>
                    <div className="mt-2 text-sm text-blue-700 font-medium">
                        Contact: <a href="mailto:zarathobaroni@gmail.com" className="underline">zarathobaroni@gmail.com</a>
                    </div>
                </div>
            </aside>

            {/* header */}
            <header className="w-full flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                    <button aria-label="Open menu" type="button" onClick={() => setIsShow(true)} className="p-2 rounded-md bg-white/70 shadow-md hover:scale-105 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5M3.75 12h16.5M3.75 18.75h16.5" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* content */}
            <main>
                <div>
                    {props.children}
                </div>
            </main>

            {/* footer */}
            <footer className="w-full bg-linear-to-r from-blue-400 via-blue-500 to-blue-600 text-white text-center py-6 mt-auto">
                <div className="max-w-5xl mx-auto px-6 flex items-center justify-center">
                    <div className="text-sm">Jara's Personal Site © 2025</div>
                </div>
            </footer>
        </div>
    )
}

export default MainTemplate
