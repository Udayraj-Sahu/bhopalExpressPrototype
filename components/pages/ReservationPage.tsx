"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "sonner";

interface ReservationPageProps {
	onNavigate: (page: string) => void;
}

export default function ReservationPage({ onNavigate }: ReservationPageProps) {
	const [formData, setFormData] = useState({
		name: "",
		phone: "",
		date: "",
		guests: "",
		time: "",
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		// Simulate submission
		toast.success("Reservation confirmed! See you aboard.", {
			description: "A confirmation email has been sent to you.",
		});

		// Reset and return home after delay
		setTimeout(() => {
			onNavigate("home");
		}, 2000);
	};

	const handleChange = (field: string, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	return (
		<div className="min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 py-20 md:py-32 bg-[#F8F8F3]">
			<motion.div
				initial={{ opacity: 0, y: 30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
				className="w-full max-w-md">
				<div className="text-center mb-8 md:mb-12">
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2 }}
						className="text-[#FFB703] text-xs sm:text-sm mb-2 sm:mb-3 font-mono">
						PLATFORM RESERVATION
					</motion.div>
					<h2 className="font-canela text-2xl sm:text-3xl md:text-4xl text-[#0E0E0E]">
						Reserve Your Compartment
					</h2>
					<p className="text-[#0E0E0E] opacity-60 mt-2 text-sm sm:text-base">
						Secure your seat for an unforgettable journey
					</p>
				</div>

				<motion.form
					onSubmit={handleSubmit}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.4 }}
					className="space-y-5 sm:space-y-6 bg-white p-6 sm:p-8 shadow-lg">
					<FormField
						label="Full Name"
						type="text"
						value={formData.name}
						onChange={(value) => handleChange("name", value)}
						placeholder="Enter your name"
						delay={0.5}
					/>

					<FormField
						label="Phone Number"
						type="tel"
						value={formData.phone}
						onChange={(value) => handleChange("phone", value)}
						placeholder="+91 XXXXX XXXXX"
						delay={0.6}
					/>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<FormField
							label="Date"
							type="date"
							value={formData.date}
							onChange={(value) => handleChange("date", value)}
							delay={0.7}
						/>

						<FormField
							label="Time"
							type="time"
							value={formData.time}
							onChange={(value) => handleChange("time", value)}
							delay={0.8}
						/>
					</div>

					<FormField
						label="Number of Guests"
						type="number"
						value={formData.guests}
						onChange={(value) => handleChange("guests", value)}
						placeholder="2"
						min="1"
						max="12"
						delay={0.9}
					/>

					<motion.div
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 1 }}>
						<motion.button
							type="submit"
							className="w-full py-4 bg-[#0E0E0E] text-[#F8F8F3] relative overflow-hidden group"
							whileHover={{ scale: 1.02 }}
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
								Confirm Reservation
							</span>
						</motion.button>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 1.1 }}
						className="text-center text-xs sm:text-sm text-[#0E0E0E] opacity-60">
						By reserving, you agree to our dining policies
					</motion.div>
				</motion.form>

				<motion.button
					onClick={() => onNavigate("home")}
					className="mt-6 sm:mt-8 text-[#0E0E0E] hover:text-[#FFB703] transition-colors text-center w-full text-sm sm:text-base"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 1.2 }}>
					← Return to Home
				</motion.button>
			</motion.div>
		</div>
	);
}

interface FormFieldProps {
	label: string;
	type: string;
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
	min?: string;
	max?: string;
	delay: number;
}

function FormField({
	label,
	type,
	value,
	onChange,
	placeholder,
	min,
	max,
	delay,
}: FormFieldProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay }}>
			<Label
				htmlFor={label}
				className="text-[#0E0E0E] mb-2 block text-sm sm:text-base">
				{label}
			</Label>
			<Input
				id={label}
				type={type}
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder={placeholder}
				min={min}
				max={max}
				required
				className="w-full border-[#0E0E0E]/20 focus:border-[#FFB703] focus:ring-[#FFB703] bg-[#F8F8F3] text-sm sm:text-base"
			/>
		</motion.div>
	);
}
