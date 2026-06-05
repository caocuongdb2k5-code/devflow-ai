function Sidebar() {
  return (
    <aside className="w-64 min-h-[calc(100vh-64px)] bg-slate-900 text-white p-4">
      <h2 className="font-bold text-xl mb-8">
        MENU
      </h2>

      <ul className="space-y-2">
        <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
          Dashboard
        </li>

        <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
          Projects
        </li>

        <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
          Tasks
        </li>

        <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
          Settings
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;