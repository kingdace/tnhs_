import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const location = useLocation();

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (openDropdown && !event.target.closest(".dropdown-container")) {
                setOpenDropdown(null);
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [openDropdown]);

    const navItems = [
        {
            path: "/",
            label: "Home",
            color: "from-blue-500 to-blue-600",
        },
        {
            path: "/about",
            label: "About Us",
            color: "from-green-500 to-green-600",
            hasDropdown: true,
            dropdownItems: [
                {
                    path: "/about",
                    label: "Overview",
                },
                {
                    path: "/about?tab=strategic",
                    label: "Mission & Vision",
                },
                {
                    path: "/about?tab=history",
                    label: "School History",
                },
                {
                    path: "/about?tab=information",
                    label: "School Information",
                },
                { path: "/about?tab=hymn", label: "School Hymn" },
            ],
        },
        {
            path: "/faculty",
            label: "Faculty",
            color: "from-purple-500 to-purple-600",
            hasDropdown: true,
            dropdownItems: [
                {
                    path: "/faculty",
                    label: "All Faculty",
                },
                {
                    path: "/faculty?department=math",
                    label: "Mathematics",
                },
                {
                    path: "/faculty?department=science",
                    label: "Science",
                },
                {
                    path: "/faculty?department=english",
                    label: "English",
                },
                {
                    path: "/faculty?department=filipino",
                    label: "Filipino",
                },
            ],
        },
        {
            path: "/events",
            label: "Events",
            color: "from-orange-500 to-orange-600",
            hasDropdown: true,
            dropdownItems: [
                {
                    path: "/events",
                    label: "All Events",
                },
                {
                    path: "/events?type=academic",
                    label: "Academic",
                },
                {
                    path: "/events?type=sports",
                    label: "Sports",
                },
                {
                    path: "/events?type=cultural",
                    label: "Cultural",
                },
                {
                    path: "/events?type=community",
                    label: "Community",
                },
            ],
        },
        {
            path: "/media",
            label: "Gallery",
            color: "from-pink-500 to-pink-600",
            hasDropdown: true,
            dropdownItems: [
                {
                    path: "/media",
                    label: "All Photos",
                },
                {
                    path: "/media?category=events",
                    label: "Events",
                },
                {
                    path: "/media?category=campus",
                    label: "Campus",
                },
                {
                    path: "/media?category=students",
                    label: "Students",
                },
                {
                    path: "/media?category=faculty",
                    label: "Faculty",
                },
            ],
        },
        {
            path: "/enrollment",
            label: "Enrollment",
            color: "from-yellow-500 to-yellow-600",
            hasDropdown: true,
            dropdownItems: [
                {
                    path: "/enrollment",
                    label: "Overview",
                },
                {
                    path: "/enrollment?section=requirements",
                    label: "Requirements",
                },
                {
                    path: "/enrollment?section=process",
                    label: "Process",
                },
                {
                    path: "/enrollment?section=forms",
                    label: "Forms",
                },
                {
                    path: "/enrollment?section=faq",
                    label: "FAQ",
                },
            ],
        },
        {
            path: "/contact",
            label: "Contact",
            color: "from-red-500 to-red-600",
            hasDropdown: true,
            dropdownItems: [
                {
                    path: "/contact",
                    label: "Contact Info",
                },
                {
                    path: "/contact?section=location",
                    label: "Location",
                },
                {
                    path: "/contact?section=hours",
                    label: "Office Hours",
                },
                {
                    path: "/contact?section=departments",
                    label: "Departments",
                },
            ],
        },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <div>
            {/* Professional Navigation Bar */}
            <nav className="bg-white/95 backdrop-blur-md shadow-lg relative z-50 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-20">
                        {/* Mobile Menu Button - Left Side */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-gray-800 hover:text-blue-600 focus:outline-none p-3 rounded-lg hover:bg-gray-100 transition-all duration-300"
                                aria-label="Toggle menu"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </div>

                        {/* Mobile Logo and School Name - Center */}
                        <div className="md:hidden flex items-center space-x-3 mx-auto">
                            <div className="relative">
                                <img
                                    src="/images/LOGO.jpg"
                                    alt="TNHS Logo"
                                    className="h-14 w-14 rounded-full border-3 border-blue-600 shadow-lg"
                                />
                            </div>
                            <div>
                                <div className="text-xl font-bold text-gray-900 tracking-wide">
                                    TNHS
                                </div>
                                <div className="text-xs font-medium text-blue-600 tracking-wide whitespace-nowrap">
                                    TAFT NATIONAL HIGH SCHOOL
                                </div>
                            </div>
                        </div>

                        {/* Logo and School Name - Left Side (Desktop) */}
                        <div className="hidden md:flex items-center space-x-4">
                            <div className="relative">
                                <img
                                    src="/images/LOGO.jpg"
                                    alt="TNHS Logo"
                                    className="h-16 w-16 rounded-full border-3 border-blue-600 shadow-lg"
                                />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-white tracking-wide">
                                    TNHS
                                </div>
                                <div className="text-sm font-medium text-[#f59e0b] tracking-wide whitespace-nowrap">
                                    TAFT NATIONAL HIGH SCHOOL
                                </div>
                            </div>
                        </div>

                        {/* Desktop Navigation - Right Side */}
                        <div className="hidden md:flex space-x-1 ml-auto">
                            {navItems.map((item) => (
                                <div key={item.path} className="relative">
                                    {item.hasDropdown ? (
                                        // Dropdown Menu Item
                                        <div className="relative dropdown-container">
                                            <div className="flex items-center">
                                                {/* Main Link - Clickable */}
                                                <Link
                                                    to={item.path}
                                                    className={`relative px-6 py-4 text-base font-semibold transition-all duration-300 group rounded-xl flex items-center ${
                                                        isActive(item.path)
                                                            ? "bg-white text-[#1e3a8a] shadow-lg"
                                                            : "text-white hover:text-[#f59e0b] hover:bg-white/10"
                                                    }`}
                                                >
                                                    <span className="flex items-center space-x-2 relative z-10">
                                                        {item.label ===
                                                        "About Us" ? (
                                                            <div className="text-center">
                                                                <div className="text-sm leading-tight">
                                                                    About
                                                                </div>
                                                                <div className="text-sm leading-tight">
                                                                    Us
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="tracking-wide">
                                                                {item.label}
                                                            </span>
                                                        )}
                                                    </span>
                                                </Link>

                                                {/* Dropdown Arrow Button */}
                                                <button
                                                    onClick={() => {
                                                        setOpenDropdown(
                                                            openDropdown ===
                                                                item.label
                                                                ? null
                                                                : item.label
                                                        );
                                                    }}
                                                    className="px-2 py-4 text-white hover:text-[#f59e0b] transition-all duration-300"
                                                >
                                                    <svg
                                                        className={`w-4 h-4 transition-transform duration-200 ${
                                                            openDropdown ===
                                                            item.label
                                                                ? "rotate-180"
                                                                : ""
                                                        }`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 9l-7 7-7-7"
                                                        />
                                                    </svg>
                                                </button>
                                            </div>

                                            {/* Dropdown Menu */}
                                            {openDropdown === item.label && (
                                                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 transform transition-all duration-200">
                                                    {item.dropdownItems.map(
                                                        (dropdownItem) => (
                                                            <Link
                                                                key={
                                                                    dropdownItem.path
                                                                }
                                                                to={
                                                                    dropdownItem.path
                                                                }
                                                                className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                                                                onClick={() =>
                                                                    setOpenDropdown(
                                                                        null
                                                                    )
                                                                }
                                                            >
                                                                <span className="font-medium">
                                                                    {
                                                                        dropdownItem.label
                                                                    }
                                                                </span>
                                                            </Link>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        // Regular Menu Item
                                        <Link
                                            to={item.path}
                                            className={`relative px-6 py-4 text-base font-semibold transition-all duration-300 group rounded-xl flex items-center ${
                                                isActive(item.path)
                                                    ? "bg-white text-[#1e3a8a] shadow-lg"
                                                    : "text-white hover:text-[#f59e0b] hover:bg-white/10"
                                            }`}
                                        >
                                            <span className="flex items-center space-x-2 relative z-10">
                                                <span className="tracking-wide">
                                                    {item.label}
                                                </span>
                                                {/* Dropdown Arrow for all items except Home */}
                                                {item.path !== "/" && (
                                                    <svg
                                                        className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 9l-7 7-7-7"
                                                        />
                                                    </svg>
                                                )}
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Search Icon - Right Side (Mobile) */}
                        <div className="md:hidden flex items-center">
                            <button className="text-white hover:text-[#f59e0b] focus:outline-none p-3 rounded-lg hover:bg-white/10 transition-all duration-300">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Overlay */}
                    {isOpen && (
                        <div
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md transition-all duration-300"
                            onClick={(e) => {
                                // Only close if clicking the overlay itself, not the menu
                                if (e.target === e.currentTarget) {
                                    setIsOpen(false);
                                }
                            }}
                        ></div>
                    )}

                    {/* Simple Mobile Menu Dropdown */}
                    <div
                        className={`md:hidden fixed left-0 right-0 top-16 z-50 transition-all duration-300 transform ${
                            isOpen
                                ? "translate-y-0 opacity-100"
                                : "-translate-y-full opacity-0 pointer-events-none"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-[#1e3a8a] shadow-lg border-t border-[#1e3a8a]/50">
                            {/* Mobile Menu Header */}
                            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1e3a8a]/50 bg-[#1e3a8a]">
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <img
                                            src="/images/LOGO.jpg"
                                            alt="TNHS Logo"
                                            className="h-20 w-20 rounded-full border-3 border-white shadow-lg"
                                        />
                                    </div>
                                    <div>
                                        <div className="text-white font-bold text-lg">
                                            TNHS
                                        </div>
                                        <div className="text-[#f59e0b] text-sm whitespace-nowrap">
                                            TAFT NATIONAL HIGH SCHOOL
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2.5 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                                >
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <div className="py-2 max-h-[calc(80vh-80px)] overflow-y-auto">
                                {navItems.map((item) => (
                                    <div key={item.path}>
                                        {item.hasDropdown ? (
                                            <div>
                                                <button
                                                    onClick={() => {
                                                        setOpenDropdown(
                                                            openDropdown ===
                                                                item.label
                                                                ? null
                                                                : item.label
                                                        );
                                                    }}
                                                    className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-all duration-200 ${
                                                        isActive(item.path)
                                                            ? "bg-white/10 text-white border-l-4 border-[#f59e0b]"
                                                            : "text-white hover:bg-white/10 hover:text-[#f59e0b]"
                                                    }`}
                                                >
                                                    <div className="flex items-center space-x-4">
                                                        <span className="font-medium text-base">
                                                            {item.label}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        {isActive(
                                                            item.path
                                                        ) && (
                                                            <div className="w-2 h-2 bg-white rounded-full"></div>
                                                        )}
                                                        <svg
                                                            className={`w-5 h-5 transition-all duration-300 ${
                                                                openDropdown ===
                                                                item.label
                                                                    ? "rotate-180 scale-110"
                                                                    : ""
                                                            }`}
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M19 9l-7 7-7-7"
                                                            />
                                                        </svg>
                                                    </div>
                                                </button>

                                                {/* Clean Dropdown Items */}
                                                {openDropdown ===
                                                    item.label && (
                                                    <div className="bg-gray-50 border-l-4 border-blue-500">
                                                        {item.dropdownItems.map(
                                                            (
                                                                dropdownItem,
                                                                index
                                                            ) => (
                                                                <Link
                                                                    key={
                                                                        dropdownItem.path
                                                                    }
                                                                    to={
                                                                        dropdownItem.path
                                                                    }
                                                                    className="block px-8 py-3 text-sm text-gray-600 hover:bg-white hover:text-[#f59e0b] transition-colors duration-200"
                                                                    onClick={() => {
                                                                        setIsOpen(
                                                                            false
                                                                        );
                                                                        setOpenDropdown(
                                                                            null
                                                                        );
                                                                    }}
                                                                    style={{
                                                                        animationDelay: `${
                                                                            index *
                                                                            50
                                                                        }ms`,
                                                                    }}
                                                                >
                                                                    <div className="flex items-center space-x-3">
                                                                        <span className="font-medium text-base">
                                                                            {
                                                                                dropdownItem.label
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                </Link>
                                                            )
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <Link
                                                to={item.path}
                                                className={`block px-4 py-3 text-sm transition-all duration-200 ${
                                                    isActive(item.path)
                                                        ? "bg-white/10 text-white border-l-4 border-[#f59e0b]"
                                                        : "text-white hover:bg-white/10 hover:text-[#f59e0b]"
                                                }`}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                <div className="flex items-center space-x-4">
                                                    <span className="font-medium text-base">
                                                        {item.label}
                                                    </span>
                                                </div>
                                                {isActive(item.path) && (
                                                    <div className="w-2 h-2 bg-white rounded-full ml-auto"></div>
                                                )}
                                            </Link>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
