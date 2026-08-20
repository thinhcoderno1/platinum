"use client";

import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { navs } from "./nav-data";

export default function MenuComponent() {
  return (
    
    <div className="md:hidden ">
      <Menu as="div" className="relative inline-block text-left w-full">
        {({ open }) => (
          <>
            <Menu.Button className="bg-white border-0 flex text-base font-semibold items-center w-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M2 5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm0 5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm0 5a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1z"
                />
              </svg>
            </Menu.Button>

            <Menu.Items
              className={`absolute left-0 top-0 mt-2 origin-top divide-y divide-gray-100 bg-white shadow-lg ring-1 ring-black/5 focus:outline-none ${
                open ? 'block' : 'hidden'
              }`}
            >
              {navs.map((menu, index) => {
                const items = menu.items;
                return items && items.length > 0 ? (
                  <Menu key={index} as="div" className="w-full">
                    {({ open: subMenuOpen }) => (
                      <>
                        <Menu.Button className="bg-white border-0 flex text-base font-semibold items-center justify-between w-full px-4 py-2 whitespace-nowrap">
                          {menu.label}
                          <ChevronDownIcon
                            className={`h-5 w-5 text-gray-600 ${subMenuOpen ? 'transform rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </Menu.Button>

                        <Transition
                          as={Fragment}
                          enter="transition ease-out duration-100"
                          enterFrom="transform opacity-0 scale-95"
                          enterTo="transform opacity-100 scale-100"
                          leave="transition ease-in duration-75"
                          leaveFrom="transform opacity-100 scale-100"
                          leaveTo="transform opacity-0 scale-95"
                        >
                          <Menu.Items className="w-full origin-top divide-y divide-gray-100 bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
                            <div className="px-4">
                              {items.map((item, itemIndex) => (
                                <Menu.Item key={itemIndex}>
                                  {({ active }) => (
                                    <a
                                      href={item.link}
                                      className={`${
                                        active ? 'bg-gray-200' : 'text-gray-900'
                                      } group flex w-full items-center text-base rounded-md px-2 py-2 text-left whitespace-nowrap overflow-hidden`}
                                    >
                                      {item.label}
                                    </a>
                                  )}
                                </Menu.Item>
                              ))}
                            </div>
                          </Menu.Items>
                        </Transition>
                      </>
                    )}
                  </Menu>
                ) : (
                  <a
                    key={index}
                    href={menu.link}
                    className="bg-white border-0 flex text-base font-semibold items-center justify-between w-full px-4 py-2 whitespace-nowrap text-gray-900"
                  >
                    {menu.label}
                  </a>
                );
              })}
            </Menu.Items>
          </>
        )}
      </Menu>
    </div>
  

  );
}
