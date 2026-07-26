import AgentCard from "./components/ui/AgentCard";

const agents = [
  {
    title: "Resume Agent",
    description: "Analyze resumes and calculate ATS score.",
  },
  {
    title: "Code Review Agent",
    description: "Review GitHub repositories and suggest improvements.",
  },
  {
    title: "Interview Agent",
    description: "Conduct AI-powered mock interviews.",
  },
  {
    title: "Data Analysis Agent",
    description: "Analyze CSV files and generate reports.",
  },
  {
    title: "Learning Agent",
    description: "Create personalized learning roadmaps.",
  },
  {
    title: "Job Match Agent",
    description: "Match resumes with job descriptions.",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 p-6">
        <h1 className="text-4xl font-bold">
          🚀 MultiAgent
        </h1>

        <p className="text-slate-400 mt-2">
          AI Multi-Agent Career Assistant
        </p>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard
              key={agent.title}
              title={agent.title}
              description={agent.description}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;