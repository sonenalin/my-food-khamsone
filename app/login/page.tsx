"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const [userid, setUserid] = useState("");
	const [userpass, setUserpass] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setLoading(true);

		const res = await fetch("https://nalongview.codelao.com/pages/api/login.php", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ userid, userpass }),
		});

		const data = await res.json();
		setLoading(false);

		if (data.value === "success") {
			localStorage.setItem("userid", data.userid);
			window.dispatchEvent(new Event("storage")); // ✅ ทำให้ Header อัปเดตทันที
			router.push("/dashboard");
		} else {
			setError(data.message);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
			<div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
				<h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
					🔐 ເຂົ້າສູ່ລະບົບ
				</h1>

				<form onSubmit={handleLogin} className="space-y-4">
					<div>
						<label className="block text-gray-700 mb-1">ຊື່ຜູ້ໃຊ້</label>
						<input
							type="text"
							className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
							value={userid}
							onChange={(e) => setUserid(e.target.value)}
							required
							placeholder="ກະລຸນາປ້ອນຊື່ຜູ້ໃຊ້"
						/>
					</div>

					<div>
						<label className="block text-gray-700 mb-1">ລະຫັດຜ່ານ</label>
						<input
							type="password"
							className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
							value={userpass}
							onChange={(e) => setUserpass(e.target.value)}
							required
							placeholder="********"
						/>
					</div>

					{error && (
						<p className="text-red-600 text-sm text-center bg-red-100 py-2 rounded-lg">
							{error}
						</p>
					)}

					<button
						type="submit"
						disabled={loading}
						className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
					>
						{loading ? "ກຳລັງກວດສອບ..." : "ເຂົ້າລະບົບ"}
					</button>
				</form>

				<p className="text-center text-sm mt-4 text-gray-500">
					© {new Date().getFullYear()} ຮ້ານອາຫານຄຳສອນ
				</p>
			</div>
		</div>
	);
}
