"use client";

import { motion } from "motion/react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallbak";
import { useState } from "react";
import { X } from "lucide-react";

interface MenuCategory {
	id: string;
	name: string;
	image: string;
	items: { name: string; description: string; price: string }[];
}

const menuCategories: MenuCategory[] = [
	{
		id: "starters",
		name: "Starters",
		image: "https://images.unsplash.com/photo-1744848279507-f6e20e647792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYXBwZXRpemVyc3xlbnwxfHx8fDE3NjI5NTM3NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
		items: [
			{
				name: "Railway Samosa Trio",
				description:
					"Crispy triangles with three fillings: potato, paneer, and lamb",
				price: "₹280",
			},
			{
				name: "Platform Pakora Platter",
				description: "Assorted fritters with mint chutney",
				price: "₹320",
			},
			{
				name: "Station Special Chaat",
				description: "A medley of sweet, spicy, and tangy flavors",
				price: "₹250",
			},
		],
	},
	{
		id: "mains",
		name: "Main Course",
		image: "https://images.unsplash.com/photo-1605719161691-5d9771fc144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwcGxhdHRlcnxlbnwxfHx8fDE3NjI4NjQwNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
		items: [
			{
				name: "Express Thali",
				description: "A complete journey through Indian flavors",
				price: "₹680",
			},
			{
				name: "Bhopal Biryani",
				description: "Fragrant basmati with tender meat and saffron",
				price: "₹750",
			},
			{
				name: "Compartment Curry Collection",
				description: "Choice of three regional curries with naan",
				price: "₹620",
			},
		],
	},
	{
		id: "desserts",
		name: "Desserts",
		image: "https://images.unsplash.com/photo-1689672235241-a670b81fce93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydHxlbnwxfHx8fDE3NjI4OTA5NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
		items: [
			{
				name: "Gulab Jamun Railway Style",
				description: "Warm milk dumplings in saffron syrup",
				price: "₹220",
			},
			{
				name: "Kulfi on Tracks",
				description: "Traditional Indian ice cream trio",
				price: "₹280",
			},
			{
				name: "Journey's End Kheer",
				description: "Rice pudding with cardamom and pistachios",
				price: "₹240",
			},
		],
	},
	{
		id: "drinks",
		name: "Drinks",
		image: "https://images.unsplash.com/photo-1683544599381-be284dbd9abf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMGRyaW5rcyUyMGJhcnxlbnwxfHx8fDE3NjI4NzcxMjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
		items: [
			{
				name: "Platform Masala Chai",
				description: "Served in traditional kulhad",
				price: "₹80",
			},
			{
				name: "Mango Lassi Express",
				description: "Creamy yogurt drink with fresh mangoes",
				price: "₹180",
			},
			{
				name: "Locomotive Lemonade",
				description: "Fresh lime with mint and black salt",
				price: "₹120",
			},
		],
	},
	{
		id: "chef-special",
		name: "Chef Special",
		image: "https://images.unsplash.com/photo-1681270543584-8e541a1bb056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZ3xlbnwxfHx8fDE3NjI4Njk5MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
		items: [
			{
				name: "First Class Lamb Rogan Josh",
				description: "Slow-cooked Kashmiri specialty",
				price: "₹850",
			},
			{
				name: "Sleeper Coach Seafood Platter",
				description: "Coastal delicacies with exotic spices",
				price: "₹920",
			},
			{
				name: "Bhopal Junction Fusion Bowl",
				description: "Chef's experimental creation of the season",
				price: "₹780",
			},
		],
	},
	{
		id: "vegan",
		name: "Vegan",
		image: "https://images.unsplash.com/photo-1762806883627-4bcbfad98a2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYW1iaWVudCUyMGxpZ2h0aW5nfGVufDF8fHx8MTc2Mjk1Mzc1OXww&ixlib=rb-4.1.0&q=80&w=1080",
		items: [
			{
				name: "Garden Route Bowl",
				description: "Seasonal vegetables with quinoa and tahini",
				price: "₹480",
			},
			{
				name: "Green Signal Salad",
				description: "Fresh greens with roasted chickpeas",
				price: "₹380",
			},
			{
				name: "Plant-Based Platform Curry",
				description: "Coconut-based curry with tofu",
				price: "₹520",
			},
		],
	},
];

export default function MenuPage() {
	const [selectedCategory, setSelectedCategory] =
		useState<MenuCategory | null>(null);

	return (
		<div className="min-h-screen pt-20 md:pt-32 pb-12 md:pb-20 bg-[#0E0E0E]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-center mb-8 md:mb-16">
					<h2 className="font-canela text-3xl sm:text-4xl md:text-5xl text-[#F8F8F3] mb-3 md:mb-4">
						The Compartment of Flavours
					</h2>
					<p className="text-[#F8F8F3] opacity-70 text-sm sm:text-base">
						Select your journey through taste
					</p>
				</motion.div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
					{menuCategories.map((category, index) => (
						<MenuCard
							key={category.id}
							category={category}
							index={index}
							onClick={() => setSelectedCategory(category)}
						/>
					))}
				</div>
			</div>

			{/* Menu Detail Modal */}
			{selectedCategory && (
				<MenuDetail
					category={selectedCategory}
					onClose={() => setSelectedCategory(null)}
				/>
			)}
		</div>
	);
}

interface MenuCardProps {
	category: MenuCategory;
	index: number;
	onClick: () => void;
}

function MenuCard({ category, index, onClick }: MenuCardProps) {
	return (
		<motion.button
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: index * 0.1, duration: 0.6 }}
			onClick={onClick}
			className="relative h-64 sm:h-72 md:h-80 overflow-hidden group cursor-pointer"
			whileHover={{ scale: 1.02 }}>
			<motion.div
				className="absolute inset-0"
				whileHover={{ scale: 1.05 }}
				transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
				<ImageWithFallback
					src={category.image}
					alt={category.name}
					className="w-full h-full object-cover"
				/>
			</motion.div>

			<div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/50 to-transparent" />

			<div className="absolute inset-0 flex items-end p-4 sm:p-6">
				<div className="text-left">
					<div className="text-[#FFB703] text-xs sm:text-sm mb-1 sm:mb-2 font-mono">
						COMPARTMENT {(index + 1).toString().padStart(2, "0")}
					</div>
					<h3 className="text-[#F8F8F3] text-xl sm:text-2xl font-canela">
						{category.name}
					</h3>
				</div>
			</div>

			{/* Hover particle effect simulation */}
			<motion.div
				className="absolute inset-0 pointer-events-none"
				initial={{ opacity: 0 }}
				whileHover={{ opacity: 0.1 }}>
				<div className="absolute inset-0 bg-[#FFB703]" />
			</motion.div>
		</motion.button>
	);
}

interface MenuDetailProps {
	category: MenuCategory;
	onClose: () => void;
}

function MenuDetail({ category, onClose }: MenuDetailProps) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
			style={{ backgroundColor: "rgba(14, 14, 14, 0.95)" }}
			onClick={onClose}>
			<motion.div
				initial={{ y: "100%" }}
				animate={{ y: 0 }}
				exit={{ y: "100%" }}
				transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
				className="bg-[#F8F8F3] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 md:p-12 relative"
				onClick={(e) => e.stopPropagation()}>
				<button
					onClick={onClose}
					className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#0E0E0E] hover:text-[#FFB703] transition-colors">
					<X size={24} />
				</button>

				<div className="mb-6 sm:mb-8">
					<div className="text-[#FFB703] text-xs sm:text-sm mb-2 font-mono">
						MENU
					</div>
					<h3 className="font-canela text-2xl sm:text-3xl md:text-4xl text-[#0E0E0E]">
						{category.name}
					</h3>
				</div>

				<div className="space-y-6 sm:space-y-8">
					{category.items.map((item, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.3 + index * 0.1 }}
							className="border-b border-[#0E0E0E]/20 pb-4 sm:pb-6 last:border-0">
							<div className="flex justify-between items-start mb-2 gap-2">
								<h4 className="text-[#0E0E0E] text-sm sm:text-base">
									{item.name}
								</h4>
								<span className="text-[#FFB703] text-sm sm:text-base flex-shrink-0">
									{item.price}
								</span>
							</div>
							<p className="text-[#0E0E0E] opacity-60 text-xs sm:text-sm">
								{item.description}
							</p>
						</motion.div>
					))}
				</div>
			</motion.div>
		</motion.div>
	);
}
