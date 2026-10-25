import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import { useState } from "react";
import { Bell, ChevronDown, LogOut, PenSquare, Settings, User } from "lucide-react";

const Navbar: React.FC = () => {
  const { user, logout, getNotifications } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    try {
      const res = await logout();
      if (!res.success) {
        toast.error(res.message);
        return;
      }
      toast.success(res.message);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const fetchNotifications = async () => {
    try {
      setDropdownOpen(false);
      setNotificationsOpen(!notificationsOpen);
      if (!notificationsOpen) {
        const res = await getNotifications();
        setNotifications(res.data);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
      setLoading(false);
    }
  };

  const toggleProfile = () => {
    setNotificationsOpen(false);
    setDropdownOpen(!dropdownOpen);
  };

  const menuItem =
    "flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-emerald-600";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/70 bg-white/80 px-4 py-3 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5" aria-label="Blogify home">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            className="h-9 w-9"
            aria-hidden="true"
          >
            <rect width="64" height="64" rx="16" fill="#059669" />
            <path
              d="M24 16 V48 M24 16 H34 a8 8 0 0 1 0 16 H24 M34 32 a8 8 0 0 1 0 16 H24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="47" cy="17" r="3.5" fill="#A7F3D0" />
          </svg>
          <span className="text-2xl font-extrabold tracking-tight text-emerald-600">
            Blogify
          </span>
        </Link>

        {/* Navigation Items */}
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              {/* Create Post Button */}
              <Link
                to="/create"
                className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md hover:bg-emerald-700 active:scale-95"
              >
                <PenSquare className="h-4 w-4" />
                <span className="hidden sm:inline">Create</span>
              </Link>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={fetchNotifications}
                  aria-label="Notifications"
                  className="relative rounded-full p-2.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-emerald-600"
                >
                  <Bell className="h-5 w-5" />
                  {!loading && notifications.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white ring-2 ring-white">
                      {notifications.length > 99 ? "99+" : notifications.length}
                    </span>
                  )}
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 z-50 mt-3 w-80 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
                    <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                      <h3 className="font-semibold text-gray-900">Notifications</h3>
                      {!loading && notifications.length > 0 && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-600">
                          {notifications.length}
                        </span>
                      )}
                    </div>

                    <div className="max-h-64 divide-y divide-gray-50 overflow-y-auto">
                      {loading ? (
                        <p className="px-4 py-6 text-center text-sm text-gray-500">Loading...</p>
                      ) : notifications.length === 0 ? (
                        <div className="flex flex-col items-center gap-2 px-4 py-8 text-gray-400">
                          <Bell className="h-6 w-6" />
                          <p className="text-sm">You're all caught up</p>
                        </div>
                      ) : (
                        notifications.map((note, index) => (
                          <div
                            key={index}
                            className="px-4 py-3 transition-colors hover:bg-gray-50"
                          >
                            <p className="text-sm leading-snug text-gray-800">{note}</p>
                          </div>
                        ))
                      )}
                    </div>

                    <Link
                      to="/all-notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="block border-t border-gray-100 px-4 py-3 text-center text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-50"
                    >
                      View all
                    </Link>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleProfile}
                  className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-gray-100"
                >
                  <img
                    src={
                      user.profilePicture ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        user.userName || user.email
                      )}&background=059669&color=fff&size=128`
                    }
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-emerald-100"
                  />
                  <span className="hidden text-sm font-medium text-gray-800 sm:inline">
                    {user.userName || "User"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 transition-transform ${dropdownOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 z-50 mt-3 w-56 overflow-hidden rounded-2xl border border-gray-100 bg-white py-1 shadow-xl">
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {user.userName || "User"}
                      </p>
                      <p className="truncate text-xs text-gray-500">{user.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className={menuItem}
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setDropdownOpen(false)}
                      className={menuItem}
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>

                    <div className="my-1 border-t border-gray-100" />

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-rose-600 transition-colors hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md hover:bg-emerald-700 active:scale-95"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(dropdownOpen || notificationsOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setDropdownOpen(false);
            setNotificationsOpen(false);
          }}
        />
      )}
    </nav>
  );
};

export default Navbar;