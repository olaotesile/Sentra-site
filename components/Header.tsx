import Link from "next/link";

export const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter text-white">
                    SENTRA
                </Link>
                <nav className="hidden md:flex gap-8">
                    {["Technology", "Mission", "Company", "Careers"].map((item) => (
                        <Link
                            key={item}
                            href="#"
                            className="text-xs font-mono text-zinc-400 hover:text-white transition-colors uppercase tracking-wider"
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

            </div>
        </header>
    );
};
