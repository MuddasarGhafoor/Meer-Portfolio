"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const pages = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
    { name: "About", path: "/about", icon: "fa-solid fa-user" },
    { name: "Skills", path: "/skills", icon: "fa-solid fa-lightbulb" },
    { name: "Work", path: "/work", icon: "fa-solid fa-briefcase" },
    { name: "Contact", path: "/contact", icon: "fa-solid fa-envelope" },
  ];

  return (
    <nav className="navbar">
      <ul className="navLinks">
        {pages.map((page) => (
          <li
            key={page.path}
            className={`navItem ${pathname === page.path ? "active" : ""}`}
          >
            <Link href={page.path} className="navLink">
              <i className={`${page.icon} navIcon`}></i>
              <span className="navText">{page.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
