import { NavLink, useNavigate } from "react-router-dom";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { 
  Bars3Icon, 
  XMarkIcon, 
  HomeIcon, 
  UserIcon, 
  LockClosedIcon, 
  UserPlusIcon, 
  UserCircleIcon,
  ChevronDownIcon,
  PlusCircleIcon,
  CogIcon,
  ArrowRightOnRectangleIcon,
  MapIcon
} from "@heroicons/react/24/outline";
import ApiService from "../../Service/ApiService";
import SuccessFailAlert from "./SuccessFailAlert";

export default function Navbar() {
  const isAuthenticated = ApiService.isAuthennticated();
  const userRole = ApiService.userType();
  const navigate = useNavigate();

  // Basic navigation for non-authenticated users
  const navigation = [
    { name: "Home", href: "/", icon: HomeIcon },
    ...(!isAuthenticated
      ? [
          { name: "Login", href: "/login", icon: UserIcon },
          { name: "SignUp", href: "/Register", icon: UserPlusIcon },
        ]
      : []),
  ];

  // Admin dropdown options
  const adminOptions = [
    { name: "Admin Profile", href: "/admin/profile", icon: UserCircleIcon },
    { name: "Add Train", href: "/admin/add-train", icon: PlusCircleIcon },
    { name: "Manage System", href: "/admin/manage", icon: CogIcon },
  ];

  // User dropdown options
  const userOptions = [
    { name: "Profile", href: "/profile", icon: UserCircleIcon },
    { name: "My Trips", href: "/my-trips", icon: MapIcon },
  ];

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      ApiService.logout();
      SuccessFailAlert("success", "Logout successfully");
      navigate("/login");
    }
  };

  const currentOptions = userRole === "ADMIN" ? adminOptions : userOptions;

  return (
    <Disclosure as="nav" className="w-full fixed top-0 z-40 pointer-events-none">
      {({ open }) => (
        <>
          <div className="px-6 py-2 pointer-events-auto">
            <div className="container mx-auto flex justify-between items-center bg-black/20 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/10">
              {/* Left Side - Logo */}
              <div className="text-white text-xl font-bold tracking-wide">
                TakeYourTicket
              </div>

              {/* Right Side - Navigation */}
              <div className="hidden md:flex items-center space-x-4">
                {/* Basic Navigation Links */}
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `flex items-center space-x-1 text-white hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        isActive ? "text-blue-400 font-semibold bg-white/10" : "hover:bg-white/5"
                      }`
                    }
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </NavLink>
                ))}

                {/* User/Admin Dropdown Menu */}
                {isAuthenticated && (
                  <Menu as="div" className="relative">
                    <MenuButton className="flex items-center space-x-2 text-white hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-white/5">
                      <UserCircleIcon className="h-5 w-5" />
                      <span>Welcome, {userRole === "ADMIN" ? "Admin User" : "User"}</span>
                      <ChevronDownIcon className="h-4 w-4" />
                    </MenuButton>

                    <MenuItems className="absolute right-0 mt-2 w-56 origin-top-right bg-white/95 backdrop-blur-sm rounded-lg shadow-lg ring-1 ring-black/5 focus:outline-none">
                      <div className="p-2">
                        {/* User Type Badge */}
                        <div className="flex items-center justify-between px-3 py-2 mb-2 bg-gray-100 rounded-md">
                          <span className="text-sm text-gray-600">Welcome, Admin User</span>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {userRole}
                          </span>
                        </div>

                        {/* Dropdown Options */}
                        {currentOptions.map((option) => (
                          <MenuItem key={option.name}>
                            {({ active }) => (
                              <NavLink
                                to={option.href}
                                className={`flex items-center space-x-3 px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
                                  active ? "bg-gray-100 text-gray-900" : "text-gray-700"
                                }`}
                              >
                                <option.icon className="h-5 w-5" />
                                <span>{option.name}</span>
                              </NavLink>
                            )}
                          </MenuItem>
                        ))}

                        {/* Logout Button */}
                        <MenuItem>
                          {({ active }) => (
                            <button
                              onClick={handleLogout}
                              className={`flex items-center space-x-3 w-full px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
                                active ? "bg-red-50 text-red-700" : "text-red-600"
                              }`}
                            >
                              <ArrowRightOnRectangleIcon className="h-5 w-5" />
                              <span>Logout</span>
                            </button>
                          )}
                        </MenuItem>
                      </div>
                    </MenuItems>
                  </Menu>
                )}
              </div>

              {/* Mobile Menu Button */}
              <DisclosureButton className="md:hidden text-white hover:text-blue-400 focus:outline-none p-2 rounded-md hover:bg-white/5 transition-colors duration-200">
                {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
              </DisclosureButton>
            </div>
          </div>

          {/* Mobile Menu */}
          <DisclosurePanel className="md:hidden pointer-events-auto">
            <div className="mx-6 mt-2 bg-black/90 backdrop-blur-sm rounded-lg border border-white/10 shadow-lg">
              <div className="px-4 py-4 space-y-1">
                {/* Basic Navigation for Mobile */}
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `flex items-center space-x-2 text-white hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        isActive ? "text-blue-400 font-semibold bg-white/10" : "hover:bg-white/5"
                      }`
                    }
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </NavLink>
                ))}

                {/* Mobile User Options */}
                {isAuthenticated && (
                  <>
                    <div className="border-t border-white/20 my-2 pt-2">
                      <div className="text-white/70 text-xs font-medium px-3 py-1 mb-2">
                        {userRole === "ADMIN" ? "ADMIN PANEL" : "USER PANEL"}
                      </div>
                      {currentOptions.map((option) => (
                        <NavLink
                          key={option.name}
                          to={option.href}
                          className={({ isActive }) =>
                            `flex items-center space-x-2 text-white hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                              isActive ? "text-blue-400 font-semibold bg-white/10" : "hover:bg-white/5"
                            }`
                          }
                        >
                          <option.icon className="h-5 w-5" />
                          <span>{option.name}</span>
                        </NavLink>
                      ))}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2 text-red-400 hover:text-red-300 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-red-500/10"
                      >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}