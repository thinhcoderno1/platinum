"use client";

import { useState, Fragment, useEffect } from "react";
import { Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { navs } from "./nav-data";

export default function MenuComponent() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleClick = (e: React.MouseEvent, link?: string) => {
    if (link && isMounted) {
      e.preventDefault();
      if (link.startsWith("http")) {
        // External link, navigate directly
        window.location.href = link; // This will reload the page
      } else {
        // Internal link, navigate using Next.js router
        router.push(link);
      }
    }
  };

  return (
    <div className="hidden md:flex items-center justify-between" >
      {navs.map((menu, index) => (
        <div
          key={index}
          className="relative inline-block text-left"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div 
            className="bg-white border-0 flex text-base font-semibold items-center mx-1 cursor-pointer"
            onClick={(e) => handleClick(e, menu.link)}
          >
            {menu.label}
            {menu.items && (
              <ChevronDownIcon
                className={`h-5 w-5 text-gray-600`}
                aria-hidden="true"
              />
            )}
          </div>

          {menu.items && (
            <Transition
              show={hoveredIndex === index}
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <div className="absolute mt-2 w-72 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
                <div className="px-1 py-1">
                  {menu.items.map((item, itemIndex) => (
                    <Link key={itemIndex} href={item.link} passHref>
                      <div
                        className="group flex w-full items-center text-base rounded-md !px-2 !py-2 text-left whitespace-nowrap hover:bg-blue-500 hover:text-white text-gray-900"
                      >
                        {item.label}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Transition>
          )}
        </div>
      ))}
    </div>
  );
}
