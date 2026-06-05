import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
function Home() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            Welcome to DevFlow AI
          </p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <StatCard title="Projects" value="12" />
            <StatCard title="Tasks" value="84" />
            <StatCard title="Team Members" value="7" />
</div>
        </main>
      </div>
    </div>
  );
}

export default Home;