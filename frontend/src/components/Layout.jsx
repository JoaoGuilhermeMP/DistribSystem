import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "⊞" },
  { to: "/funcionarios", label: "Funcionários", icon: "👤" },
  { to: "/tipo-funcionarios", label: "Tipos de Funcionário", icon: "🏷" },
  { to: "/produtos", label: "Produtos", icon: "📦" },
  { to: "/tipo-itens", label: "Tipos de Item", icon: "🗂" },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-stone-900 border-r border-stone-800 flex flex-col fixed h-full z-10">
        <div className="px-5 py-6 border-b border-stone-800">
          <span className="font-display text-xl text-brand-400 tracking-tight">DistribSystem</span>
          <p className="text-xs text-stone-500 mt-0.5">Gestão de Distribuidora</p>
        </div>

        <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-brand-500/20 text-brand-400 font-medium"
                    : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-stone-800">
          <p className="text-xs text-stone-600 leading-relaxed">
            João Guilherme<br />Machado Palma
          </p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col ml-56">
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <footer className="border-t border-stone-800 px-6 py-3 text-center text-xs text-stone-600">
          DistribSystem &mdash; Desenvolvido por <span className="text-stone-500 font-medium">João Guilherme Machado Palma</span>
        </footer>
      </div>
    </div>
  );
}
