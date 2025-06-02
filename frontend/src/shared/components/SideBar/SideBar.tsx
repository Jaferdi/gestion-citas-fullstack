"use client";

import React, { useRef, useState } from "react";
import { useLogout } from "@/auth/Logout/hooks/UseLogout";
import { Sidebar } from "primereact/sidebar";
import CustomButton from "../Button/Button";
import { StyleClass } from "primereact/styleclass";
import Link from "next/link";
import { Avatar } from "primereact/avatar";
interface MenuItem {
  label: string;
  icon: string;
  to?: string;
  items?: MenuItem[];
}

interface SubMenuProps {
  item: MenuItem;
  level?: number;
}

const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    icon: "pi pi-home",
    to: "/dashboard/admin",
  },
  {
    label: "Management",
    icon: "pi pi-cog",
    items: [
      {
        label: "Departments",
        icon: "pi pi-building",
        to: "/departments",
      },
      {
        label: "Staff",
        icon: "pi pi-users",
        to: "/staff",
      },
      {
        label: "Subdepartments",
        icon: "pi pi-sitemap",
        to: "/subdepartments",
      },
      {
        label: "Appointments",
        icon: "pi pi-calendar",
        to: "/appointments",
      },
      {
        label: "Procedures",
        icon: "pi pi-file",
        to: "/procedures",
      },
      {
        label: "Users",
        icon: "pi pi-users",
        to: "/users",
      },
    ],
  },
    {
        label: "Environment",
        icon: "pi pi-globe",
        items: [
        {
            label: "Locations",
            icon: "pi pi-map-marker",
            to: "/locations",
        },
        {
            label: "Offices",
            icon: "pi pi-building",
            to: "/offices",
        },
        {
            label: "Rooms",
            icon: "pi pi-th-large",
            to: "/rooms",
        },
        ],
    },
    {
        label: "Settings",
        icon: "pi pi-cog",
        items: [
        {
            label: "Profile Settings",
            icon: "pi pi-user-edit",
            to: "/settings/profile",
        },
        {
            label: "System Settings",
            icon: "pi pi-cog",
            to: "/settings/system",
        },
        ],
    },

];

const SubMenu: React.FC<SubMenuProps> = ({ item, level = 0 }) => {
  const btnRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  if (item.items) {
    return (
      <div className="submenu-container">
        <div ref={btnRef}>
          <StyleClass
            nodeRef={btnRef}
            selector="@next"
            enterClassName="hidden"
            enterActiveClassName="slidedown"
            leaveToClassName="hidden"
            leaveActiveClassName="slideup"
          >
            <button
              className={`p-button p-button-text w-full flex justify-between items-center py-2 px-3 hover:bg-gray-100 transition-colors ${
                level > 0 ? "pl-8" : ""
              }`}
              onClick={() => setIsOpen(!isOpen)}
              type="button"
            >
              <span className="flex items-center gap-2">
                <i className={item.icon}></i>
                <span>{item.label}</span>
              </span>
              <i
                className={`pi transition-transform duration-200 ${
                  isOpen ? "pi-chevron-up" : "pi-chevron-down"
                }`}
              ></i>
            </button>
          </StyleClass>
        </div>
        <ul
          className={`list-none m-0 overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-screen" : "max-h-0"
          }`}
        >
          {item.items.map((subItem, index) => (
            <li key={index}>
              <SubMenu item={subItem} level={level + 1} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <Link
      href={item.to || "#"}
      className={`flex items-center gap-2 py-2 px-3 hover:bg-gray-100 transition-colors text-gray-700 no-underline ${
        level > 0 ? "pl-8" : ""
      }`}
    >
      <i className={item.icon}></i>
      <span>{item.label}</span>
    </Link>
  );
};

const SidebarMenu = () => {
  const [visible, setVisible] = useState(false);
  const logout = useLogout();

  return (
    <>
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="relative"
      >
        <CustomButton
          icon="pi pi-bars"
          className="p-button-rounded p-button-text"
          aria-label="Menú"
        />
        <Sidebar
          visible={visible}
          onHide={() => setVisible(false)}
          position="left"
          className="p-sidebar-md w-full sm:w-[300px]"
          modal={false}
          showCloseIcon={false}
        >
          <div className="flex flex-col h-full">
            <div className="p-4 border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold m-0">Hacienda</h2>
              <img
                src="./logo.png"
                alt="Logo"
                className="w-[50px] h-[50px] object-cover"
              />
            </div>

            <nav className="flex-1 overflow-y-auto">
              {menuItems.map((item) => (
                <SubMenu key={item.label} item={item} />
              ))}
            </nav>

            <div className="p-4 border-t">
              <CustomButton
                icon="pi pi-sign-out"
                iconPos="right"
                className="w-full "
                label="Logout"
                severity="danger"
                onClick={() => {
                  logout.logout();
                }}
              />
            </div>

            <div className="border-t p-3 flex items-center gap-2">
              <Avatar
                image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9QohJgESfFMM0Ew3lBhP_Ua4L7vbgFVNCWQ&s"
                size="normal"
                shape="circle"
              />
              <span className="font-semibold text-sm"> "Usuario"</span>
            </div>
          </div>
        </Sidebar>
      </div>
    </>
  );
};

export default SidebarMenu;
