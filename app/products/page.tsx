"use client";

import React, { useEffect, useState } from "react";

type Product = {
	code1?: string;
	product_id: string;
	product_name: string;
	category_id: string;
	price: number;
	qty: number;
	img_url?: string;
};

export default function ProductList() {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const res = await fetch(
					"https://nalongview.codelao.com/pages/api/get_products.php"
				);
				const data = await res.json();
				setProducts(data);
			} catch (err) {
				console.error("LOAD ERROR:", err);
			} finally {
				setLoading(false);
			}
		};

		fetchProducts();
	}, []);

	return (
		<main className="p-6 bg-gray-100 min-h-screen">
			<h1 className="text-2xl font-bold mb-4 text-center">📦 ລາຍການສິນຄ້າ</h1>

			{loading ? (
				<p className="text-center text-gray-600">⏳ ກຳລັງໂຫຼດ...</p>
			) : (
				<table className="w-full border border-gray-300 bg-white rounded-lg overflow-hidden">
					<thead className="bg-gray-200 text-gray-700">
						<tr>
							<th className="p-2 border">ID</th>
							<th className="p-2 border">ຊື່ສິນຄ້າ</th>
							<th className="p-2 border">ຫມວດຫມູ່</th>
							<th className="p-2 border">ລາຄາ</th>
							<th className="p-2 border">ຈຳນວນ</th>
							<th className="p-2 border">ຮູບ</th>
						</tr>
					</thead>
					<tbody>
						{products.map((p, index) => (
							<tr key={index} className="text-center hover:bg-gray-100">
								<td className="p-2 border">{p.product_id}</td>
								<td className="p-2 border">{p.product_name}</td>
								<td className="p-2 border">{p.category_id}</td>
								<td className="p-2 border text-orange-600 font-semibold">
									{Number(p.price).toLocaleString()} ₭
								</td>
								<td className="p-2 border">{p.qty}</td>
								<td className="p-2 border">
									<img
										src={p.img_url ? "https://nalongview.codelao.com/" + p.img_url : "/no-image.png"}
										alt={p.product_name}
										className="w-14 h-14 object-cover rounded"
										onError={(e) => (e.currentTarget.src = "/no-image.png")}
									/>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</main>
	);
}
