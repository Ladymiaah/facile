import { Check } from "lucide-react";
import Image from "next/image";


export default function HeroSection() {
  return (
    <div className="text-center ">
        <h1 className="text-[#ff3303] text-3xl sm:text-7xl  mt-10 mx-4 leading-snug">
            Top Skincare Treatments <br/>
            Tailored Your Needs
        </h1>
        <p className="text-[#e91d0b] text-xs sm:text-lg font-sans mt-3 ">Join thousands who have transformed their skin with facile. Science- <br/>
         backed formulas designed for your unique skin needs.</p>

         <div className="flex justify-center gap-6 mt-6 mb-10">
            <button className="bg-[#fc3700] text-[#f8b799] rounded-full py-2 px-6">
                Shop Now
            </button>
            <button className="border border-[#fc3700] text-[#e91d0b] sm:text-lg rounded-full py-2 px-6 ">
                Find Your Routine
            </button>
         </div>

         <div className="flex flex-col sm:flex-row sm:text-lg justify-center text-[#e91d0b] gap-6">
            <span className="flex items-center gap-1">
                <Check className="" size={24}/>
                <p className="">Clinically Proven Formulas</p>
            </span>
            <span className="flex items-center gap-1">
                <Check className="" size={24}/>
                <p className="">Personalized Skincare Plans</p>
            </span>
            <span className="flex items-center gap-1">
                <Check className="" size={24}/>
                <p className="">Expert Advice & Ongoing Support</p>
            </span>
         </div>
         <Image src="/hero-img.png" alt="hero image" width={1700} height={200} className="mx-auto mt-10 s" />
    </div>
  );
}