"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallbak";
import { useRef } from "react";

const galleryImages = [
	{
		url: "https://images.unsplash.com/photo-1759258712197-3d642698782b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdHJhaW4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjI5NTM3NTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
		caption: "The Vintage Carriage",
		description: "Our dining hall recreates the golden age of rail travel",
	},
	{
		url: "https://images.unsplash.com/photo-1744776411221-702f2848b0b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYyODQ3Njg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
		caption: "Ambient Elegance",
		description: "Where warm lighting meets timeless design",
	},
	{
		url: "https://images.unsplash.com/photo-1605719161691-5d9771fc144f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwcGxhdHRlcnxlbnwxfHx8fDE3NjI4NjQwNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
		caption: "A Feast for the Senses",
		description: "Traditional flavors presented with modern flair",
	},
	{
		url: "https://images.unsplash.com/photo-1681270543584-8e541a1bb056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZ3xlbnwxfHx8fDE3NjI4Njk5MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
		caption: "Culinary Artistry",
		description: "Our chefs craft each dish with passion",
	},
	{
		url: "https://images.unsplash.com/photo-1583065689608-42b2a025a124?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbiUyMHdpbmRvdyUyMHZpZXd8ZW58MXx8fHwxNzYyOTUzNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
		caption: "Through the Window",
		description: "Every seat offers a journey worth remembering",
	},
	{
		url: "https://images.unsplash.com/photo-1762806883627-4bcbfad98a2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYW1iaWVudCUyMGxpZ2h0aW5nfGVufDF8fHx8MTc2Mjk1Mzc1OXww&ixlib=rb-4.1.0&q=80&w=1080",
		caption: "Evening at the Express",
		description: "The perfect setting for memorable moments",
	},
];

export default function GalleryPage() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start start", "end end"],
	});

	return (
		<div
			ref={containerRef}
			className="min-h-screen pt-20 md:pt-32 pb-12 md:pb-20 bg-[#0E0E0E]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mb-8 md:mb-16">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-center">
					<h2 className="font-canela text-3xl sm:text-4xl md:text-5xl text-[#F8F8F3] mb-3 md:mb-4">
						Windows of Memory
					</h2>
					<p className="text-[#F8F8F3] opacity-70 text-sm sm:text-base">
						Glimpses through the carriage of time
					</p>
				</motion.div>
			</div>

			<div className="overflow-x-auto scrollbar-hide">
				<div className="flex gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-8 min-w-max pb-6 md:pb-8">
					{galleryImages.map((image, index) => (
						<GalleryFrame
							key={index}
							image={image}
							index={index}
							scrollProgress={scrollYProgress}
						/>
					))}
				</div>
			</div>

			<style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
		</div>
	);
}

interface GalleryFrameProps {
	image: { url: string; caption: string; description: string };
	index: number;
	scrollProgress: any;
}

function GalleryFrame({ image, index, scrollProgress }: GalleryFrameProps) {
	const opacity = useTransform(
		scrollProgress,
		[index * 0.15, index * 0.15 + 0.1, index * 0.15 + 0.2],
		[0.3, 1, 0.3]
	);

	return (
		<motion.div
			initial={{ opacity: 0, x: 100 }}
			whileInView={{ opacity: 1, x: 0 }}
			viewport={{ once: true }}
			transition={{
				delay: index * 0.1,
				duration: 0.8,
				ease: [0.4, 0, 0.2, 1],
			}}
			className="relative flex-shrink-0 w-[280px] sm:w-[400px] md:w-[500px] lg:w-[600px] group"
			style={{ opacity }}>
			{/* Train Window Frame Effect */}
			<div
				className="relative overflow-hidden"
				style={{ clipPath: "inset(0 0 0 0 round 8px)" }}>
				<motion.div
					whileHover={{ scale: 1.05 }}
					transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
					<ImageWithFallback
						src={image.url}
						alt={image.caption}
						className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover"
					/>
				</motion.div>

				{/* Window Reflection Effect */}
				<motion.div
					className="absolute inset-0 bg-gradient-to-br from-[#F8F8F3]/10 to-transparent pointer-events-none"
					initial={{ opacity: 0.3 }}
					whileHover={{ opacity: 0 }}
				/>
			</div>

			{/* Caption */}
			<motion.div
				initial={{ opacity: 0, y: 10 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ delay: index * 0.1 + 0.3 }}
				className="mt-4 md:mt-6 text-[#F8F8F3]">
				<div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
					<span className="w-2 h-2 rounded-full bg-[#FFB703] flex-shrink-0" />
					<h3 className="font-mono text-sm sm:text-base">
						{image.caption}
					</h3>
				</div>
				<p className="text-xs sm:text-sm opacity-70 ml-4 sm:ml-5">
					{image.description}
				</p>
			</motion.div>
		</motion.div>
	);
}
