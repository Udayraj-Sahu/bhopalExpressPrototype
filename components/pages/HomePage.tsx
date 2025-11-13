"use client";

import { motion } from "motion/react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallbak";
import { ChevronDown } from "lucide-react";

interface HomePageProps {
	onNavigate: (page: string) => void;
	onScrollNext?: () => void;
}

export default function HomePage({ onNavigate, onScrollNext }: HomePageProps) {
	return (
		<div className="relative h-screen w-full overflow-hidden">
			{/* Background Image with Overlay */}
			<div className="absolute inset-0">
				<ImageWithFallback
					src="https://images.unsplash.com/photo-1589474910729-a76dad56a391?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbiUyMHN0YXRpb24lMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NjI5NTM3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
					alt="Train station platform"
					className="w-full h-full object-cover"
				/>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 0.7 }}
					transition={{ duration: 1 }}
					className="absolute inset-0 bg-[#0E0E0E]"
				/>
			</div>

			{/* Content */}
			<div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						delay: 0.5,
						duration: 1,
						ease: [0.4, 0, 0.2, 1],
					}}
					className="max-w-4xl">
					<h1 className="font-canela text-[#F8F8F3] text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 tracking-wide">
						A Journey Through Flavour
					</h1>
					<p className="text-[#F8F8F3] text-base sm:text-lg md:text-xl mb-8 md:mb-12 opacity-90">
						At Hotel Lake View Ashok, Bhopal
					</p>

					<motion.button
						onClick={() => onNavigate("reservation")}
						className="px-6 sm:px-8 py-3 sm:py-4 bg-[#0E0E0E] text-[#F8F8F3] border border-[#FFB703] relative overflow-hidden group text-sm sm:text-base"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.98 }}>
						<motion.span
							className="absolute inset-0 bg-[#FFB703]"
							initial={{ scaleX: 0 }}
							whileHover={{ scaleX: 1 }}
							transition={{
								duration: 0.3,
								ease: [0.4, 0, 0.2, 1],
							}}
							style={{ originX: 0 }}
						/>
						<span className="relative z-10 group-hover:text-[#0E0E0E] transition-colors">
							<span className="hidden sm:inline">
								Reserve Your Compartment →
							</span>
							<span className="sm:hidden">Book Now →</span>
						</span>
					</motion.button>
				</motion.div>
			</div>

			{/* Scroll Indicator */}
			<motion.button
				onClick={onScrollNext}
				className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
				animate={{ opacity: [0.5, 1, 0.5] }}
				transition={{
					duration: 2,
					repeat: Infinity,
					ease: "easeInOut",
				}}
				whileHover={{ scale: 1.1 }}>
				<span className="text-[#FFB703] text-xs sm:text-sm">
					Scroll to explore
				</span>
				<motion.div
					animate={{ x: [0, 10, 0] }}
					transition={{
						duration: 1.5,
						repeat: Infinity,
						ease: "easeInOut",
					}}>
					<ChevronDown
						className="text-[#FFB703] rotate-[-90deg]"
						size={20}
					/>
				</motion.div>
			</motion.button>
		</div>
	);
}
