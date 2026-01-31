import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 text-sm mb-4 md:mb-0">
          {new Date().getFullYear()} SamirPortfolio.
        </div>
        <div className="flex space-x-6">
          <Link href="https://github.com/sparkle-mind" target="_blank" className="text-gray-400 hover:text-white transition-all duration-75 curser-pointer   hover:scale-110">
            <Image src="/images/github.svg" alt="GitHub" width={24} height={24} />
          </Link>
          <Link href="https://www.linkedin.com/in/samir-vanpariya" target="_blank" className="text-gray-400 hover:text-white transition-all duration-75 curser-pointer hover:scale-110">
            <Image src="/images/linkdin.svg" alt="linkdin" width={24} height={24} />
          </Link>
        </div>
      </div>
      
    </footer>
  );
}
