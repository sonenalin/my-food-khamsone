"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Header() {
	const router = useRouter();
	const [menuOpen, setMenuOpen] = useState(false);
	const [langOpen, setLangOpen] = useState(false);
	const [adminOpen, setAdminOpen] = useState(false);
	const [lang, setLang] = useState("LA");
	const [userid, setUserid] = useState<string | null>(null);

	// ✅ โหลด session ตอนเริ่ม
	useEffect(() => {
		setUserid(localStorage.getItem("userid"));

		// ✅ ฟัง event localStorage (Login / Logout)
		const syncAuthState = () => {
			setUserid(localStorage.getItem("userid"));
		};

		window.addEventListener("storage", syncAuthState);
		return () => window.removeEventListener("storage", syncAuthState);
	}, []);

	// ✅ Logout function
	const handleLogout = () => {
		localStorage.removeItem("userid");
		setUserid(null); // ✅ ทำให้ UI เปลี่ยนทันที
		router.push("/login");
	};

	return (
		<header className="bg-orange-500 text-white shadow-md sticky top-0 z-50">
			<nav className="container mx-auto flex justify-between items-center px-6 py-4">

				{/* ✅ โลโก้ */}
				<Link href="/" className="text-2xl font-bold tracking-wide hover:opacity-90">
					🍜 ຮ້ານອາຫານຄຳສອນ
				</Link>

				{/* ✅ ปุ่ม Toggle เมนูมือถือ */}
				<button
					className="md:hidden text-white text-3xl focus:outline-none"
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? <X size={28} /> : <Menu size={28} />}
				</button>

				{/* ✅ เมนูหลัก */}
				<div
					className={`${menuOpen ? "block" : "hidden"} absolute md:static top-16 left-0 w-full md:w-auto bg-orange-500 md:bg-transparent md:flex md:items-center md:space-x-6 text-lg transition-all duration-300`}
				>

					{/* ✅ แสดงเฉพาะตอน Login แล้ว */}
					{userid && (
						<>
							<Link href="/category" className="block px-6 py-3 md:p-0 hover:text-yellow-200" onClick={() => setMenuOpen(false)}>ປະເພດສິນຄ້າ</Link>
							<Link href="/products" className="block px-6 py-3 md:p-0 hover:text-yellow-200" onClick={() => setMenuOpen(false)}>ລາຍການສິນຄ້າ</Link>
							<Link href="/report" className="block px-6 py-3 md:p-0 hover:text-yellow-200" onClick={() => setMenuOpen(false)}>ລາຍງານການຂາຍ</Link>
						</>
					)}

					{/* ✅ ปุ่ม Login สำหรับมือถือ */}
					{!userid && (
						<Link href="/login" className="block px-6 py-3 hover:bg-orange-600 transition md:hidden">
							Login
						</Link>
					)}
				</div>

				{/* ✅ เมนูขวาบน */}
				<div className="hidden md:flex items-center space-x-6 text-lg relative">

					{/* 🌐 Language Dropdown */}
					<div className="relative">
						<button className="flex items-center gap-1 hover:text-yellow-200" onClick={() => setLangOpen(!langOpen)}>
							🌐 {lang} <ChevronDown size={16} />
						</button>
						{langOpen && (
							<div className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-28 py-2">
								<button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => { setLang("LA"); setLangOpen(false); }}>LA</button>
								<button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => { setLang("EN"); setLangOpen(false); }}>EN</button>
							</div>
						)}
					</div>

					{/* ✅ ปุ่ม Login (ยังไม่ Login) */}
					{!userid && (
						<Link
							href="/login"
							className="bg-white text-orange-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 transition"
						>
							Login
						</Link>
					)}

					{/* ✅ Admin Menu (Login แล้ว) */}
					{userid && (
						<div className="relative">
							<button className="flex items-center gap-1 hover:text-yellow-200" onClick={() => setAdminOpen(!adminOpen)}>
								👤 Admin <ChevronDown size={16} />
							</button>
							{adminOpen && (
								<div className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-36 py-2">
									<Link href="/profile" className="block px-4 py-2 hover:bg-gray-200">Profile</Link>
									<Link href="/settings" className="block px-4 py-2 hover:bg-gray-200">Settings</Link>
									<button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-red-200 text-red-600">
										Logout
									</button>
								</div>
							)}
						</div>
					)}
				</div>
			</nav>
		</header>
	);
}
