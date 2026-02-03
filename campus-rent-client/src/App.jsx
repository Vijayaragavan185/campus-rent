function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-pulse">
          CampusRent
        </h1>
        <p className="text-2xl md:text-3xl text-white mb-8">
          Coming Soon
        </p>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
          Peer-to-peer academic resource rental platform for SRM University
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">📚 Books</h3>
            <p className="text-sm">Rent or share textbooks</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">💻 Electronics</h3>
            <p className="text-sm">Share gadgets & devices</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">🎓 Resources</h3>
            <p className="text-sm">Academic materials</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
