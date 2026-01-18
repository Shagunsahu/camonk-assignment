import { useState } from 'react';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import CreateBlogModal from './components/CreateBlogModal';
import { Search, Bell } from 'lucide-react';

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans text-slate-900">
      <nav className="bg-white border-b px-4 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white font-bold p-1 rounded text-lg">CA</div>
            <span className="font-bold text-xl tracking-tight">MONK</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600">Tools</a>
            <a href="#" className="hover:text-blue-600">Practice</a>
            <a href="#" className="hover:text-blue-600">Events</a>
            <a href="#" className="hover:text-blue-600">Job Board</a>
            <a href="#" className="hover:text-blue-600">Points</a>
          </div>

          <div className="flex items-center gap-4">
            <CreateBlogModal />
            <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
              <Search size={20} />
            </button>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700">
              Profile
            </button>
          </div>
        </div>
      </nav>

      <header className="bg-white pt-12 pb-8 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
          CA Monk Blog
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Stay updated with the latest trends in finance, accounting, and career growth
        </p>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-6">
          <h2 className="font-bold text-xl text-slate-900">Latest Articles</h2>
          <BlogList onSelectBlog={setSelectedId} selectedId={selectedId} />
        </aside>

        <section className="lg:col-span-8">
          {selectedId ? (
            <BlogDetail id={selectedId} />
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 h-[600px] flex flex-col items-center justify-center text-center p-8">
              <div className="bg-blue-50 p-6 rounded-full mb-6">
                <Bell size={48} className="text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Select an Article</h3>
              <p className="text-slate-500 max-w-md">
                Click on any article from the left to read full content.
              </p>
            </div>
          )}
        </section>

      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="text-white font-bold text-lg mb-2">CA MONK</p>
            <p className="mb-4 text-xs">Empowering the next generation of financial leaders.</p>
            <p className="text-xs">© 2024 CA Monk. All rights reserved.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>Job Board</li>
              <li>Practice Tests</li>
              <li>Mentorship</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li>Blog</li>
              <li>Webinars</li>
              <li>Case Studies</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 text-sm">Connect</h4>
            <ul className="space-y-2 text-xs">
              <li>LinkedIn</li>
              <li>Twitter</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;