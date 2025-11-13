"use client";
import { motion } from "motion/react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallbak";

export default function AboutPage() {
	return (
		<div className="min-h-screen pt-20 md:pt-32 pb-12 md:pb-20">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.8 }}
					className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
					{/* Text Content - 60% */}
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{
							delay: 0.3,
							duration: 0.8,
							ease: [0.4, 0, 0.2, 1],
						}}
						className="lg:col-span-3 space-y-6 md:space-y-8">
						<div>
							<motion.div
								className="inline-block px-3 md:px-4 py-2 border border-[#FFB703] mb-4 md:mb-6 relative"
								whileHover={{
									backgroundColor: "#FFB703",
									color: "#0E0E0E",
								}}
								transition={{ duration: 0.3 }}>
								<span className="text-xs sm:text-sm">
									Platform No. 1
								</span>
							</motion.div>

							<h2 className="font-canela text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6 text-[#0E0E0E]">
								The Platform Story
							</h2>
						</div>

						<div className="space-y-4 md:space-y-6 text-[#0E0E0E] opacity-80 text-sm sm:text-base">
							<p>
								In 1995, on the bustling platform of Bhopal
								Junction, a dream was born. What started as a
								humble refreshment stall has transformed into a
								culinary landmark that captures the essence of
								Indias railway heritage.
							</p>

							<p>
								Bhopal Express isnt just a restaurant—its a
								celebration of journeys, connections, and the
								stories shared over meals. Every dish tells a
								tale of the routes weve traveled, the cities
								weve connected, and the hearts weve touched
								along the way.
							</p>

							<p>
								From our signature railway-style masala chai
								served in traditional kulhads to our chefs
								special thali that mirrors the diversity of
								Indian cuisine, each offering is crafted with
								the same care and warmth that defined railway
								dining in its golden era.
							</p>

							<div className="pt-4 border-t border-[#0E0E0E]/20">
								<div className="flex gap-4 sm:gap-8 text-xs sm:text-sm font-mono">
									<div>
										<div className="text-[#FFB703] mb-1">
											EST.
										</div>
										<div>1995</div>
									</div>
									<div>
										<div className="text-[#FFB703] mb-1">
											LOCATION
										</div>
										<div>Bhopal</div>
									</div>
									<div>
										<div className="text-[#FFB703] mb-1">
											CUISINE
										</div>
										<div>Pan-Indian</div>
									</div>
								</div>
							</div>
						</div>
					</motion.div>

					{/* Image - 40% */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.6, duration: 1 }}
						className="lg:col-span-2 relative order-first lg:order-last">
						<motion.div
							className="absolute inset-0 bg-[#FFB703] opacity-0"
							animate={{ opacity: [0, 0.2, 0] }}
							transition={{
								duration: 3,
								repeat: Infinity,
								repeatDelay: 2,
							}}
							style={{ mixBlendMode: "multiply" }}
						/>
						<ImageWithFallback
							src="https://images.unsplash.com/photo-1744776411221-702f2848b0b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYyODQ3Njg3fDA&ixlib=rb-4.1.0&q=80&w=1080"
							alt="Restaurant interior"
							className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover shadow-2xl"
						/>
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
}
