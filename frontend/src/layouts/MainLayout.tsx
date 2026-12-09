import { NavLink, Outlet } from "react-router-dom"

const navItems = [
  { to: "/", label: "Overview", code: "00" },
  { to: "/sessions", label: "Sessions", code: "01" },
  { to: "/tracks", label: "Tracks", code: "02" },
  { to: "/drivers", label: "Drivers", code: "03" }
];

export function MainLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <main className="flex-1 min-w-0 px-6 py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>

      <aside className="w-64 shrink-0 shadow-2xl shadow-black/40 bg-surface px-4 py-8 flex flex-col justify-between">
        <div>
          <div className="mb-8 px-3">
            <div className="font-mono text-xs uppercase tracking-wider text-primary ">
              Kart Tracker
            </div>
            <div className="mt-1 text-lg font-bold tracking-tight text-foreground">
              Pick module
            </div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => 
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-elevated text-foreground bg-elevated text-foreground shadow-sm shadow-black/25'
                      : 'text-foreground-secondary hover:bg-surface-hover hover:text-foreground border border-transparent'  
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-muted">{item.code}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  )
}