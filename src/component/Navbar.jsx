import { Menu, X } from "lucide-react";
import {Link} from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full order-b border-[#E4E8E4 bg-[#F5F6F4]/95 backdrop-blur-md">
      <nav className="mx-auto flex min-h-[76px w-full max-w-[1440px] items-center justify-between gap-6 px-4 py-2 sm:px-6 lg:px-4">
   
        <Link to="/" className="flex gap-2 shrink-0 items-center">
          <img
            src="https://res.cloudinary.com/rur5cqsg/image/upload/logo_2.png"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            alt="logo"
            className="h-6 w-auto object-contain lg:h-6"
          /> 
        </Link>

      
        <div className="hidden items-center gap-7 lg:flex xl:gap-9 font-heading">
          {[
            ["Home", "#hero"],
            ["Features", "#features"],
            ["How It Works", "#how-it-works"],
            // ["Business Overview", "#overview"],
            ["FAQ", "#faq"],
          ].map(([label, link]) => (
            <a
              key={label}
              href={link}
              className="font-heading text-sm font-medium text-[#68736C] transition-colors duration-200 hover:text-[#07865A] lg:text-sm"
            >
              {label}
            </a>
          ))}
        </div>

    
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
        

          <Link to="/signup"
           
            className="font-heading rounded-xl bg-[#07865A] px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-[#086548] active:scale-95"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Nav*/}
        <details className="group relative lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-xl border border-[#E4E8E4] bg-white text-[#1C2420] transition-colors hover:border-[#07865A] ">
            <Menu className="size-5 group-open:hidden" strokeWidth={2} />
            <X className="hidden size-5 group-open:block" strokeWidth={2} />
          </summary>

          <div className="absolute right-0 top-14 z-50 w-[min(88vw,340px)] rounded-xl border border-[#E4E8E4] bg-white p-4 shadow-xl">
            <div className="flex flex-col gap-1">
              {[
                ["Home", "#home"],
                ["Features", "#features"],
                ["How It Works", "#how-it-works"],
                ["Business Overview", "#overview"],
                ["FAQ", "#faq"],
              ].map(([label, link]) => (
                <a
                  key={label}
                  href={link}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#68736C] transition-colors hover:bg-[#E8F5EE] hover:text-[#07865A]"
                >
                  {label}
                </a>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-3 border-t border-[#E4E8E4] pt-4">
              

              <Link to="/signup"
               
                className="rounded-full bg-[#07865A] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#086548]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
export default Navbar;
