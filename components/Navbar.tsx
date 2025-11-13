import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
	onNavigate: (page: string) => void;
	currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const navItems = ["About", "Menu", "Gallery", "Reservation"];

	const handleNavigate = (page: string) => {
		onNavigate(page);
		setMobileMenuOpen(false);
	};

	return (
		<>
			<motion.header
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 md:py-6 flex justify-between items-center"
				style={{
					background: "rgba(14, 14, 14, 0.8)",
					backdropFilter: "blur(10px)",
				}}>
				<button
					onClick={() => handleNavigate("home")}
					className="font-canela text-[#F8F8F3] tracking-wide text-sm md:text-base">
					<span className="hidden sm:inline">
						Bhopal Express — Est. 1995
					</span>
					<span className="sm:hidden">Bhopal Express</span>
				</button>

				{/* Desktop Navigation */}
				<nav className="hidden md:flex gap-6 lg:gap-8">
					{navItems.map((item) => (
						<NavLink
							key={item}
							label={item}
							isActive={currentPage === item.toLowerCase()}
							onClick={() => handleNavigate(item.toLowerCase())}
						/>
					))}
				</nav>

				{/* Mobile Menu Button */}
				<button
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					className="md:hidden text-[#F8F8F3] hover:text-[#FFB703] transition-colors">
					{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
				</button>
			</motion.header>

			{/* Mobile Menu */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0, x: "100%" }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: "100%" }}
						transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
						className="fixed top-[72px] right-0 bottom-0 w-64 z-40 md:hidden"
						style={{
							background: "rgba(14, 14, 14, 0.95)",
							backdropFilter: "blur(10px)",
						}}>
						<nav className="flex flex-col gap-6 p-8">
							{navItems.map((item) => (
								<button
									key={item}
									onClick={() =>
										handleNavigate(item.toLowerCase())
									}
									className={`text-left text-[#F8F8F3] hover:text-[#FFB703] transition-colors ${
										currentPage === item.toLowerCase()
											? "text-[#FFB703]"
											: ""
									}`}>
									{item}
								</button>
							))}
						</nav>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}

interface NavLinkProps {
	label: string;
	isActive: boolean;
	onClick: () => void;
}

function NavLink({ label, isActive, onClick }: NavLinkProps) {
	return (
		<button
			onClick={onClick}
			className="relative text-[#F8F8F3] transition-colors hover:text-[#FFB703] group">
			{label}
			<motion.span
				className="absolute bottom-0 left-1/2 h-[1px] bg-[#FFB703]"
				initial={{ width: 0, x: "-50%" }}
				whileHover={{ width: "100%", x: "-50%" }}
				transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
			/>
		</button>
	);
}
