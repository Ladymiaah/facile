import { Equal } from "lucide-react";

export default function Header() {
  return (
    <header className="py-4 px-6 sm:px-16 bg-[#f7f6f2] ">
        <nav className="flex justify-between items-center">
            <h1 className="text-4xl text-[#f63102] font-bold ">facile</h1>
            <div className="flex items-center">
                <button className="bg-[#ff3603] text-[#f9d2bf] rounded-full py-2 px-6 hidden sm:block ">Get Expert Advice</button>
                <Equal className="ml-4 text-[#eb380e]" size={68} strokeWidth={1} />
            </div>
        </nav>
      
    </header>
  );
}