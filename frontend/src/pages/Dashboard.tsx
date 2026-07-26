export default function Dashboard() {
  return (
    <div className='min-h-screen bg-slate-900 text-white p-8'>
      <h1 className='text-4xl font-bold mb-4'>
        MultiAgent Dashboard
      </h1>
      <p className='text-slate-300'>
        AI-powered Multi-Agent Career Assistant
      </p>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8'>
        {[
          'Resume Agent',
          'Code Review Agent',
          'Interview Agent',
          'Data Analysis Agent',
          'Job Matching Agent',
          'Learning Agent',
        ].map((agent) => (
          <div
            key={agent}
            className='bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-blue-500 transition'
          >
            <h2 className='text-xl font-semibold'>{agent}</h2>
            <p className='text-slate-400 mt-2'>
              AI agent module coming soon.
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}