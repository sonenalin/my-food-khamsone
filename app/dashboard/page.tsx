"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
	const router = useRouter();

	useEffect(() => {
		const userid = localStorage.getItem("userid");
		if (!userid) {
			router.push("/login"); // ❌ กลับไป login ถ้าไม่มี session
		}
	}, []);

	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold">📌 ຫຼັງບ້ານຈັດການລະບົບ</h1>
			<p className="mt-2 text-gray-600">ຍິນດີຕ້ອນຮັບ, ທ່ານສາມາດຈັດການຂໍ້ມູນໃນຮ້ານໄດ້ແລ້ວ</p>
		</div>
	);
}
