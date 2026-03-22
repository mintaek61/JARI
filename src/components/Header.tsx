'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteMetadata } from '@/constants/site-metadata';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleNavClick = () => setIsMenuOpen(false);

  const isActive = (href: string) => pathname === href;

  const navigation = [
    { name: 'posts', href: '/posts' },
    { name: 'about', href: '/about' },
    { name: 'projects', href: '/projects' },
    { name: 'guestbook', href: '/guestbook' },
  ];

  const navLinkClass = (href: string) =>
    `relative inline-block text-[17px] font-medium text-[#0F1010] transition-[transform] duration-300 ease-out
     after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:w-full after:bg-[#0F1010]
     after:origin-bottom-right after:transition-transform after:duration-300 after:ease-out
     md:hover:after:scale-x-100 md:hover:after:origin-bottom-left
     ${isActive(href) ? 'after:scale-x-100' : 'after:scale-x-0'}
     max-md:text-[13px] max-md:after:scale-x-0`;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] flex justify-center w-full h-[60px] bg-white">
      <header className="flex items-center justify-between w-full max-w-[750px]">
        <Link
          href="/"
          className="w-8 h-8 md:w-10 md:h-10 bg-[#0F1010] rounded-full flex items-center justify-center flex-shrink-0"
        >
          <span className="text-white font-bold text-sm md:text-base">
            {siteMetadata.author.name[0]}
          </span>
        </Link>

        <nav className="hidden md:flex gap-[10px] items-center">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className={navLinkClass(item.href)}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-[#0F1010]"
          aria-label="메뉴"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </header>

      {isMenuOpen && (
        <div
          className="fixed top-[60px] left-0 right-0 z-[99] md:hidden bg-white border-t border-gray-200"
          aria-hidden={!isMenuOpen}
        >
          <nav className="flex flex-col p-4 gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`px-4 py-3 text-[13px] font-medium rounded-md ${
                  isActive(item.href) ? 'bg-gray-100 text-[#0F1010]' : 'text-[#0F1010] hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

