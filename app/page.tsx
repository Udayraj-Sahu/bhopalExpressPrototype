"use client";

import { useRef, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import HomePage from "@/components/pages/HomePage";
import AboutPage from "@/components/pages/AboutPage";
import MenuPage from "@/components/pages/MenuPage";
import GalleryPage from "@/components/pages/GalleryPage";
import ReservationPage from "@/components/pages/ReservationPage";

type PageType = "home" | "about" | "menu" | "gallery" | "reservation";

export default function App() {
	const scrollContainerRef = useRef<HTMLDivElement>(null);
	const [currentPage, setCurrentPage] = useState<PageType>("home");

	const pages: PageType[] = [
		"home",
		"about",
		"menu",
		"gallery",
		"reservation",
	];

	const scrollToPage = (page: PageType) => {
		const container = scrollContainerRef.current;
		if (!container) return;

		const pageIndex = pages.indexOf(page);
		const scrollTarget = pageIndex * window.innerWidth;

		container.scrollTo({
			left: scrollTarget,
			behavior: "smooth",
		});
	};

	const scrollToNext = () => {
		const currentIndex = pages.indexOf(currentPage);
		const nextIndex = (currentIndex + 1) % pages.length;
		const nextPage = pages[nextIndex];
		scrollToPage(nextPage);
	};

	const handleNavigate = (page: PageType | string) => {
		scrollToPage(page as PageType);
	};

	// Update current page based on scroll position
	useEffect(() => {
		const container = scrollContainerRef.current;
		if (!container) return;

		const handleScroll = () => {
			const scrollLeft = container.scrollLeft;
			const pageWidth = window.innerWidth;
			const pageIndex = Math.round(scrollLeft / pageWidth);
			const newPage = pages[pageIndex];

			if (newPage && newPage !== currentPage) {
				setCurrentPage(newPage);
			}
		};

		container.addEventListener("scroll", handleScroll);
		return () => container.removeEventListener("scroll", handleScroll);
	}, [currentPage]);

	// Keyboard navigation
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			const currentIndex = pages.indexOf(currentPage);

			if (e.key === "ArrowRight" || e.key === "ArrowDown") {
				e.preventDefault();
				const nextIndex = (currentIndex + 1) % pages.length;
				scrollToPage(pages[nextIndex]);
			} else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
				e.preventDefault();
				const prevIndex =
					(currentIndex - 1 + pages.length) % pages.length;
				scrollToPage(pages[prevIndex]);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [currentPage]);

	return (
		<div className="h-screen overflow-hidden bg-[#F8F8F3]">
			<Navbar onNavigate={handleNavigate} currentPage={currentPage} />

			{/* Page Indicators - Railway Stations */}
			<div className="fixed right-3 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 sm:gap-3">
				{pages.map((page, index) => (
					<button
						key={page}
						onClick={() => scrollToPage(page)}
						className="relative group">
						{/* Track line */}
						{index < pages.length - 1 && (
							<div className="absolute left-1/2 top-2 sm:top-3 -translate-x-1/2 w-[1px] h-2 sm:h-3 bg-[#F8F8F3] opacity-30" />
						)}

						{/* Station dot */}
						<div
							className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-500 ${
								currentPage === page
									? "bg-[#FFB703] scale-150 shadow-lg shadow-[#FFB703]/50"
									: "bg-[#F8F8F3] opacity-40 hover:opacity-100 hover:scale-110"
							}`}
						/>

						{/* Station name tooltip - hidden on mobile */}
						<span className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 text-xs text-[#F8F8F3] bg-[#0E0E0E] px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-mono">
							{page.charAt(0).toUpperCase() + page.slice(1)}
						</span>
					</button>
				))}
			</div>

			{/* Bottom Progress Track */}
			<div className="fixed bottom-0 left-0 right-0 z-40 h-1 bg-[#0E0E0E] opacity-20">
				<div
					className="h-full bg-[#FFB703] transition-all duration-500"
					style={{
						width: `${
							((pages.indexOf(currentPage) + 1) / pages.length) *
							100
						}%`,
					}}
				/>
			</div>

			<div
				ref={scrollContainerRef}
				className="h-full overflow-x-scroll overflow-y-hidden snap-x snap-mandatory touch-pan-x"
				style={{
					scrollbarWidth: "none",
					msOverflowStyle: "none",
					WebkitOverflowScrolling: "touch",
				}}>
				<div
					className="flex h-full"
					style={{ width: `${pages.length * 100}vw` }}>
					<div className="w-screen h-full snap-start snap-always flex-shrink-0">
						<HomePage
							onNavigate={handleNavigate}
							onScrollNext={scrollToNext}
						/>
					</div>
					<div className="w-screen h-full snap-start snap-always flex-shrink-0 overflow-y-auto">
						<AboutPage />
					</div>
					<div className="w-screen h-full snap-start snap-always flex-shrink-0 overflow-y-auto">
						<MenuPage />
					</div>
					<div className="w-screen h-full snap-start snap-always flex-shrink-0 overflow-y-auto">
						<GalleryPage />
					</div>
					<div className="w-screen h-full snap-start snap-always flex-shrink-0 overflow-y-auto">
						<ReservationPage onNavigate={handleNavigate} />
					</div>
				</div>
			</div>

			<Toaster position="bottom-right" />

			<style>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
		</div>
	);
}
