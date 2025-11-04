"use client";
import React, { useEffect, useState } from "react";

type Category = {
	category_id: string;
	category_name: string;
	category_name_en: string;
};

export default function CategoryPage() {
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const [newCat, setNewCat] = useState({ name: "", name_en: "" });
	const [editCat, setEditCat] = useState<Category | null>(null);

	// 🔹 Load Category List
	const fetchCategories = async () => {
		setLoading(true);
		try {
			const res = await fetch("https://nalongview.codelao.com/pages/api/get_catgory.php");
			if (!res.ok) throw new Error("Error fetching categories");
			const data = await res.json();
			setCategories(data);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchCategories();
	}, []);

	// ✅ Add Category
	const handleAdd = async () => {
		if (!newCat.name) return alert("กรุณากรอกชื่อหมวดหมู่");

		const res = await fetch("https://nalongview.codelao.com/pages/api/add_category.php", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(newCat), // ✅ ส่งตรงจาก state
		});

		const text = await res.text();
		console.log("RAW RESPONSE:", text);

		let result;
		try {
			result = JSON.parse(text);
		} catch (err) {
			alert("❌ API ไม่ได้ส่ง JSON กลับมา");
			return;
		}

		alert(result.message);
		fetchCategories();
		setNewCat({ name: "", name_en: "" });
	};



	// ✅ Delete Category
	const handleDelete = async (id: string) => {
		if (!confirm("ต้องการลบหมวดหมู่นี้?")) return;

		const res = await fetch("https://nalongview.codelao.com/pages/api/delete_category.php", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id }),
		});

		const result = await res.json();
		alert(result.message);
		fetchCategories();
	};


	// ✅ Update Category
	const handleUpdate = async () => {
		if (!editCat) return alert("ไม่มีข้อมูลที่ต้องแก้ไข");

		const res = await fetch("https://nalongview.codelao.com/pages/api/update_category.php", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(editCat),
		});

		const text = await res.text();
		console.log("RAW UPDATE RESPONSE:", text);

		let result;
		try {
			result = JSON.parse(text);
		} catch (err) {
			alert("❌ API ไม่ได้ส่ง JSON กลับมา");
			return;
		}

		alert(result.message);
		setEditCat(null);
		fetchCategories();
	};

	return (
		<main className="min-h-screen bg-gray-100 p-6 font-sans">
			<h1 className="text-3xl font-bold text-blue-600 text-center mb-6">📦 Category Manager</h1>

			{/* ✅ Add Form */}
			<div className="bg-white p-4 rounded-xl shadow-md mb-6 max-w-md mx-auto">
				<h2 className="text-xl font-semibold mb-2">➕ Add Category</h2>
				<input
					type="text"
					placeholder="Category name (LAO)"
					className="border p-2 w-full rounded mb-2"
					value={newCat.name}
					onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
				/>
				<input
					type="text"
					placeholder="Category name (EN)"
					className="border p-2 w-full rounded mb-2"
					value={newCat.name_en}
					onChange={(e) => setNewCat({ ...newCat, name_en: e.target.value })}
				/>
				<button
					onClick={handleAdd}
					className="bg-green-600 text-white px-4 py-2 rounded w-full"
				>
					✅ Save
				</button>
			</div>

			{loading && <p className="text-center text-gray-600">⏳ Loading...</p>}
			{error && <p className="text-center text-red-500">❌ {error}</p>}

			{/* ✅ Category List */}
			<div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
				{categories.map((cat) => (
					<div
						key={cat.category_id}
						className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all"
					>
						<h3 className="text-xl font-bold">{cat.category_name}</h3>
						<p className="text-gray-500 text-sm">{cat.category_name_en}</p>
						<p className="text-gray-400 text-xs mt-1">ID: {cat.category_id}</p>

						<div className="flex gap-2 mt-3">
							<button
								onClick={() => setEditCat(cat)}
								className="bg-yellow-500 text-white px-3 py-1 rounded"
							>
								✏ Edit
							</button>
							<button
								onClick={() => handleDelete(cat.category_id)}
								className="bg-red-600 text-white px-3 py-1 rounded"
							>
								🗑 Delete
							</button>
						</div>
					</div>
				))}
			</div>

			{/* ✅ Edit Modal */}
			{editCat && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
					<div className="bg-white p-6 rounded-xl shadow-lg w-80">
						<h2 className="text-xl font-bold mb-2">✏ Edit Category</h2>
						<input
							type="text"
							className="border p-2 w-full rounded mb-2"
							value={editCat.category_name}
							onChange={(e) => setEditCat({ ...editCat, category_name: e.target.value })}
						/>
						<input
							type="text"
							className="border p-2 w-full rounded mb-2"
							value={editCat.category_name_en}
							onChange={(e) => setEditCat({ ...editCat, category_name_en: e.target.value })}
						/>

						<div className="flex gap-2 mt-2">
							<button onClick={handleUpdate} className="bg-blue-600 text-white px-4 py-2 rounded w-full">
								💾 Save
							</button>
							<button onClick={() => setEditCat(null)} className="bg-gray-400 text-white px-4 py-2 rounded w-full">
								❌ Cancel
							</button>
						</div>
					</div>
				</div>
			)}
		</main>
	);
}
