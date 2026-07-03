// import { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../../hooks/useAuth";
// import { logout } from "../../api/auth.api";

// const links = [
//   { to: "/dashboard", icon: "🏠", label: "Dashboard", pro: false },
//   { to: "/generate", icon: "✨", label: "Generate", pro: false },
//   { to: "/history", icon: "📋", label: "History", pro: true },
//   { to: "/templates", icon: "📄", label: "Templates", pro: true },
//   { to: "/profile", icon: "👤", label: "Profile", pro: true },
//   { to: "/pricing", icon: "⚡", label: "Upgrade to Pro", pro: false },
// ];

// // ─── Moved outside ───
// function NavLinks({ isPro, onClose }) {
//   return (
//     <>
    
//       {links.map((link) => {
//         const locked = link.pro && !isPro;

        

//         if (locked) {
//           return (
//             <NavLink
//               key={link.to}
//               to="/upgrade-required"
//               onClick={onClose}
//               className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-50 transition"
//             >
//               <span>{link.icon}</span>
//               <span className="flex-1">{link.label}</span>
//               <span className="text-xs bg-indigo-50 text-indigo-400 border border-indigo-100 px-1.5 py-0.5 rounded-md">
//                 Pro
//               </span>
//             </NavLink>
//           );
//         }

//         return (
//           <NavLink
//             key={link.to}
//             to={link.to}
//             onClick={onClose}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
//                 isActive
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "text-gray-600 hover:bg-gray-100"
//               }`
//             }
//           >
//             <span>{link.icon}</span>
//             {link.label}
//           </NavLink>
//         );
//       })}
//     </>
//   );
// }

// // ─── Moved outside ───
// function UserFooter({ user, isPro, onLogout, onClose }) {
//   return (
//     <div className="px-3 py-4 border-t border-gray-200 space-y-1">
//       <div className="flex items-center gap-3 px-3 py-2">
//         <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-sm font-semibold">
//           {user?.name?.charAt(0).toUpperCase()}
//         </div>
//         <div className="min-w-0">
//           <p className="text-sm font-medium text-gray-900 truncate">
//             {user?.name}
//           </p>
//           <p className="text-xs text-gray-400">
//             {isPro ? "Pro plan" : "Free plan"}
//           </p>
//         </div>
//       </div>
//       <button
//         onClick={() => {
//           onLogout();
//           onClose?.();
//         }}
//         className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
//       >
//         🚪 Logout
//       </button>
//     </div>
//   );
// }

// export default function Sidebar() {
//   const { user, logoutUser } = useAuth();
//   const navigate = useNavigate();
//   const isPro = user?.plan === "pro";
//   const [open, setOpen] = useState(false);

//   const handleLogout = async () => {
//     try {
//       await logout();
//       // eslint-disable-next-line no-empty
//     } catch {}
//     logoutUser();
//     navigate("/");
//   };

//   return (
//     <>
//       {/* ─── DESKTOP SIDEBAR ─── */}
//       <aside className="hidden md:flex w-64 min-h-screen bg-white border-r border-gray-200 flex-col fixed left-0 top-0 z-10">
//         <div className="px-6 py-5 border-b border-gray-200">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
//               <span className="text-white text-sm font-bold">P</span>
//             </div>
//             <span className="font-semibold text-gray-900 text-lg">
//               ApplyFlow-AI
//             </span>
//           </div>
//         </div>
//         <nav className="flex-1 px-3 py-4 space-y-0.5">
//           <NavLinks isPro={isPro} onClose={() => {}} />
//         </nav>
//         <UserFooter user={user} isPro={isPro} onLogout={handleLogout} />
//       </aside>

//       {/* ─── MOBILE TOPBAR ─── */}
//       <div className="md:hidden fixed top-0 left-0 right-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
//         <div className="flex items-center gap-2">
//           <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
//             <span className="text-white text-sm font-bold">P</span>
//           </div>
//           <span className="font-semibold text-gray-900">ApplyFlow-AI</span>
//         </div>
//         <button
//           onClick={() => setOpen(true)}
//           className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
//           aria-label="Open menu"
//         >
//           <svg
//             className="w-5 h-5"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth={2}
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 6h16M4 12h16M4 18h16"
//             />
//           </svg>
//         </button>
//       </div>

//       {/* ─── MOBILE OVERLAY ─── */}
//       {open && (
//         <div
//           className="md:hidden fixed inset-0 z-30 bg-black/40"
//           onClick={() => setOpen(false)}
//         />
//       )}

//       {/* ─── MOBILE DRAWER ─── */}
//       <div
//         className={`md:hidden fixed top-0 left-0 h-full w-72 bg-white z-40 flex flex-col shadow-xl transition-transform duration-300 ${
//           open ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
//               <span className="text-white text-sm font-bold">P</span>
//             </div>
//             <span className="font-semibold text-gray-900 text-lg">
//               ApplyFlow-AI
//             </span>
//           </div>
//           <button
//             onClick={() => setOpen(false)}
//             className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 transition"
//             aria-label="Close menu"
//           >
//             <svg
//               className="w-5 h-5"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>

//         <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
//           <NavLinks isPro={isPro} onClose={() => setOpen(false)} />
//         </nav>

//         <UserFooter
//           user={user}
//           isPro={isPro}
//           onLogout={handleLogout}
//           onClose={() => setOpen(false)}
//         />
//       </div>
//     </>
//   );
// }














import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../api/auth.api";

const links = [
  { to: "/dashboard", icon: "🏠", label: "Dashboard",     pro: false },
  { to: "/generate",  icon: "✨", label: "Generate",       pro: false },
  { to: "/history",   icon: "📋", label: "History",        pro: true  },
  { to: "/templates", icon: "📄", label: "Templates",      pro: true  },
  { to: "/profile",   icon: "👤", label: "Profile",        pro: true  },
  { to: "/pricing",   icon: "⚡", label: "Upgrade to Pro", pro: false },
];


function NavLinks({ isPro, isAdmin, onClose }) {
  return (
    <>
      {links.map((link) => {
        const locked = link.pro && !isPro;

        if (locked) {
          return (
            <NavLink
              key={link.to}
              to="/upgrade-required"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-50 transition"
            >
              <span>{link.icon}</span>
              <span className="flex-1">{link.label}</span>
              <span className="text-xs bg-indigo-50 text-indigo-400 border border-indigo-100 px-1.5 py-0.5 rounded-md">
                Pro
              </span>
            </NavLink>
          );
        }

        return (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        );
      })}

      {/* ✅ Admin link — visible only for admins */}
      {isAdmin && (
        <NavLink
          to="/admin"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              isActive
                ? "bg-red-50 text-red-700"
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <span>🛡️</span>
          Admin Panel
        </NavLink>
      )}
    </>
  );
}

function UserFooter({ user, isPro, onLogout, onClose }) {
  return (
    <div className="px-3 py-4 border-t border-gray-200 space-y-1">
      <div className="flex items-center gap-3 px-3 py-2">
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-sm font-semibold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
          <p className="text-xs text-gray-400">{isPro ? "Pro plan" : "Free plan"}</p>
        </div>
      </div>
      <button
        onClick={() => { onLogout(); onClose?.(); }}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default function Sidebar() {
  const { user, logoutUser } = useAuth();
  const navigate             = useNavigate();
  const isPro                = user?.plan === "pro";
  const isAdmin              = user?.role === "admin"; // ✅
  const [open, setOpen]      = useState(false);
// const { user } = useAuth();

console.log(user);
console.log(user?.role);
  const handleLogout = async () => {
    // eslint-disable-next-line no-empty
    try { await logout(); } catch {}
    logoutUser();
    navigate("/");
  };

  return (
    <>
      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside className="hidden md:flex w-64 min-h-screen bg-white border-r border-gray-200 flex-col fixed left-0 top-0 z-10">
        <div className="px-6 py-5 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <span className="font-semibold text-gray-900 text-lg">ApplyFlow-AI</span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {/* ✅ Pass isAdmin to NavLinks */}
          <NavLinks isPro={isPro} isAdmin={isAdmin} onClose={() => {}} />
        </nav>
        <UserFooter user={user} isPro={isPro} onLogout={handleLogout} />
      </aside>

      {/* ─── MOBILE TOPBAR ─── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <span className="font-semibold text-gray-900">ApplyFlow-AI</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* ─── MOBILE OVERLAY ─── */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ─── MOBILE DRAWER ─── */}
      <div className={`md:hidden fixed top-0 left-0 h-full w-72 bg-white z-40 flex flex-col shadow-xl transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <span className="font-semibold text-gray-900 text-lg">ApplyFlow-AI</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 transition"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {/* ✅ Pass isAdmin to mobile NavLinks too */}
          <NavLinks isPro={isPro} isAdmin={isAdmin} onClose={() => setOpen(false)} />
        </nav>

        <UserFooter
          user={user}
          isPro={isPro}
          onLogout={handleLogout}
          onClose={() => setOpen(false)}
        />
      </div>
    </>
  );
}