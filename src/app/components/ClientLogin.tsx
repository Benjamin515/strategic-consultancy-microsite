import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Eye, EyeOff, LogOut, FileText, Download, Calendar } from 'lucide-react';
import { Button } from './ui/button';

// Mock client portal content
const mockClientData = {
  clientName: 'TechFlow Inc.',
  projectName: 'APAC Expansion Strategy',
  status: 'In Progress - Week 8 of 18',
  nextMeeting: 'Feb 16, 2026 at 2:00 PM EST',
  documents: [
    { name: 'Market Research Report - Q1 2026', date: 'Feb 10, 2026', size: '2.4 MB' },
    { name: 'Strategic Roadmap v2.1', date: 'Feb 5, 2026', size: '1.8 MB' },
    { name: 'Competitive Analysis Dashboard', date: 'Jan 28, 2026', size: '3.2 MB' },
    { name: 'Partnership Framework', date: 'Jan 20, 2026', size: '1.2 MB' },
  ],
  recentUpdates: [
    'Completed initial market assessment for Singapore and Indonesia',
    'Identified 3 potential strategic partners in APAC region',
    'Scheduled stakeholder interviews for Week 9',
  ],
};

export function ClientLogin() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication - in production, this would call a real auth API
    if (credentials.username && credentials.password) {
      setIsLoggedIn(true);
      // Store login state in localStorage for demo purposes
      localStorage.setItem('clientPortalAuth', 'true');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCredentials({ username: '', password: '' });
    localStorage.removeItem('clientPortalAuth');
    setIsLoginOpen(false);
  };

  // Check if user was previously logged in
  useState(() => {
    const wasLoggedIn = localStorage.getItem('clientPortalAuth') === 'true';
    if (wasLoggedIn) {
      setIsLoggedIn(true);
      setIsLoginOpen(true);
    }
  });

  return (
    <>
      {/* Floating login button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={() => setIsLoginOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
        aria-label="Client Portal"
        title="Client Portal Login"
      >
        <Lock className="h-6 w-6" />
        <span className="absolute right-full mr-3 px-3 py-1 bg-primary text-primary-foreground rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Client Portal
        </span>
      </motion.button>

      {/* Login Modal */}
      <AnimatePresence>
        {isLoginOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isLoggedIn && setIsLoginOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] bg-card rounded-lg shadow-2xl overflow-hidden"
            >
              {!isLoggedIn ? (
                // Login Form
                <div className="p-8">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                      <Lock className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-2xl mb-2">Client Portal</h2>
                    <p className="text-muted-foreground">
                      Secure access to your project documents and updates
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                      <label htmlFor="client-username" className="block mb-2">
                        Username
                      </label>
                      <input
                        id="client-username"
                        type="text"
                        value={credentials.username}
                        onChange={(e) =>
                          setCredentials({ ...credentials, username: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Enter your username"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="client-password" className="block mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="client-password"
                          type={showPassword ? 'text' : 'password'}
                          value={credentials.password}
                          onChange={(e) =>
                            setCredentials({ ...credentials, password: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring pr-12"
                          placeholder="Enter your password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-muted-foreground">Remember me</span>
                      </label>
                      <a href="#" className="text-primary hover:underline">
                        Forgot password?
                      </a>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsLoginOpen(false)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      <Button type="submit" className="flex-1">
                        Sign In
                      </Button>
                    </div>
                  </form>

                  <div className="mt-6 p-4 bg-muted/50 rounded-md text-sm text-muted-foreground">
                    <strong>Demo credentials:</strong> Enter any username and password to view the
                    client portal demo. This is a frontend-only mockup.
                  </div>
                </div>
              ) : (
                // Client Portal Dashboard
                <div className="flex flex-col h-full max-h-[90vh]">
                  {/* Header */}
                  <div className="p-6 bg-primary text-primary-foreground">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-xl mb-1">Welcome Back</h2>
                        <p className="text-sm text-primary-foreground/80">
                          {mockClientData.clientName}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleLogout}
                        className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                    <div className="p-4 bg-primary-foreground/10 rounded-md">
                      <div className="text-sm mb-1">Current Project</div>
                      <div className="text-lg">{mockClientData.projectName}</div>
                      <div className="text-sm text-primary-foreground/80 mt-2">
                        {mockClientData.status}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Next Meeting */}
                    <div className="p-4 bg-accent/30 border border-border rounded-lg">
                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <h4 className="mb-1">Next Meeting</h4>
                          <p className="text-sm text-muted-foreground">
                            {mockClientData.nextMeeting}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Recent Updates */}
                    <div>
                      <h3 className="mb-4">Recent Updates</h3>
                      <ul className="space-y-2">
                        {mockClientData.recentUpdates.map((update, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground">{update}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Documents */}
                    <div>
                      <h3 className="mb-4">Project Documents</h3>
                      <div className="space-y-3">
                        {mockClientData.documents.map((doc, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-start gap-3 flex-1 min-w-0">
                              <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <div className="text-sm mb-1 truncate">{doc.name}</div>
                                <div className="text-xs text-muted-foreground">
                                  {doc.date} • {doc.size}
                                </div>
                              </div>
                            </div>
                            <button
                              className="ml-3 p-2 hover:bg-accent rounded-md transition-colors flex-shrink-0"
                              aria-label={`Download ${doc.name}`}
                            >
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
