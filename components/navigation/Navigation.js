"use client";
import styles from "./Navigation.module.css";
import Link from "next/link";
import classNames from "classnames";
import { usePathname } from "next/navigation";

import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Add } from "@mui/icons-material";
import { Menu } from "@mui/material";

const navItems = [
  { href: "/home", id: "Home" },
  { href: "/newrecipe", id: "NewRecipe" },
  { href: "/categories", id: "Categories" },
  { href: "/register", id: "Register" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {navItems.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.id}
            href={link.href}
            className={classNames(styles.link, { [styles.active]: isActive })}
          >
            {link.id === "Home" && (
              <HomeIcon
                style={{ color: isActive ? "black" : "rgba(93, 107, 96, 0.8)" }}
              />
            )}
            {link.id === "NewRecipe" && (
              <AddIcon
                style={{ color: isActive ? "black" : "rgba(93, 107, 96, 0.8)" }}
              />
            )}
            {link.id === "Categories" && (
              <MenuBookIcon
                style={{ color: isActive ? "black" : "rgba(93, 107, 96, 0.8)" }}
              />
            )}
            {link.id === "Register" && (
              <PersonIcon
                style={{ color: isActive ? "black" : "rgba(93, 107, 96, 0.8)" }}
              />
            )}
          </Link>
        );
      })}
    </>
  );
}
// #96a399
// 9daba0
