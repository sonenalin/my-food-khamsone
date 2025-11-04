"use client";

import React from "react";

export default function ProfilePage() {
	return (
		<main className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
			<div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md text-center">
				<h1 className="text-2xl font-bold mb-4 text-blue-600">👤 ໂປຣໄຟຜູ້ໃຊ້</h1>

				{/* รูปโปรไฟล์ */}
				<div className="flex justify-center mb-4">
					<img
						src="/avatar.png"
						alt="profile"
						className="w-28 h-28 rounded-full border-4 border-blue-400 object-cover"
					/>
				</div>

				{/* ข้อมูลผู้ใช้ */}
				<div className="space-y-2 text-left text-gray-700">
					<p><span className="font-semibold">ຊື່:</span> Demo User</p>
					<p><span className="font-semibold">ອີເມວ:</span> user@email.com</p>
					<p><span className="font-semibold">ສະຖານະ:</span> Administrator</p>
				</div>

				{/* ปุ่ม */}
				<div className="mt-6 space-y-2">
					<button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
						✏️ ແກ້ໄຂໂປຣໄຟ
					</button>
					<button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
						🚪 ອອກຈາກລະບົບ
					</button>
				</div>
			</div>
		</main>
	);
}
