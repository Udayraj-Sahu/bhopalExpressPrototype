import { motion } from "motion/react";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-[#0E0E0E] text-[#F8F8F3] py-16">
			<motion.div
				initial={{ scaleX: 0 }}
				whileInView={{ scaleX: 1 }}
				viewport={{ once: true }}
				transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
				className="h-[1px] bg-[#FFB703] mb-12 origin-left"
			/>

			<div className="max-w-7xl mx-auto px-8 grid grid-cols-3 gap-12">
				{/* Logo */}
				<div>
					<div className="font-canela mb-2">Bhopal Express</div>
					<div className="text-sm opacity-70">Est. 1995</div>
				</div>

				{/* Contact */}
				<div>
					<div className="mb-4">Contact</div>
					<div className="text-sm opacity-70 space-y-2">
						<p>Hotel Lake View Ashok</p>
						<p>Bhopal, Madhya Pradesh</p>
						<p>Phone: +91 755 123 4567</p>
						<a
							href="#"
							className="block hover:text-[#FFB703] transition-colors">
							View on Map →
						</a>
					</div>
				</div>

				{/* Social */}
				<div className="flex flex-col items-end">
					<div className="mb-4">Follow</div>
					<div className="flex gap-4">
						<SocialIcon Icon={Facebook} />
						<SocialIcon Icon={Instagram} />
						<SocialIcon Icon={Twitter} />
					</div>
				</div>
			</div>

			<div className="text-center text-sm opacity-50 mt-12">
				© 2025 Bhopal Express. All journeys reserved.
			</div>
		</footer>
	);
}

function SocialIcon({ Icon }: { Icon: any }) {
	return (
		<motion.a
			href="#"
			className="w-10 h-10 border border-[#FFB703] rounded-full flex items-center justify-center hover:bg-[#FFB703] hover:text-[#0E0E0E] transition-colors"
			whileHover={{ scale: 1.1 }}
			whileTap={{ scale: 0.95 }}>
			<Icon size={18} />
		</motion.a>
	);
}
