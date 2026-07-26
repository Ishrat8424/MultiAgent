type AgentCardProps = {
  title: string;
  description: string;
};

export default function AgentCard({
  title,
  description,
}: AgentCardProps) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition duration-300 cursor-pointer">
      <h2 className="text-xl font-bold text-white mb-2">
        {title}
      </h2>

      <p className="text-slate-300">
        {description}
      </p>
    </div>
  );
}