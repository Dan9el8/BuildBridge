// src/pages/HomePage.jsx
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaHardHat, FaBuilding, FaCheckCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            BuildBridge
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link to="/#about" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 transition">About</Link>
            <Link to="/#contact" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 transition">Contact</Link>
            <Link to="/login" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 transition">Sign In</Link>
            <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/20 rounded-full filter blur-3xl animate-float delay-1000"></div>
        
        <div className="container mx-auto relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Build<span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text">Bridge</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mt-6 max-w-2xl mx-auto"
          >
            The modern platform connecting project owners with trusted contractors. Secure, transparent, efficient.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex justify-center gap-4"
          >
            <Link to="/register?role=CONTRACTOR" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition flex items-center gap-2">
              Join as Contractor <FaArrowRight />
            </Link>
            <Link to="/register?role=PROJECT_OWNER" className="px-6 py-3 bg-white/10 backdrop-blur border border-white/30 text-gray-800 dark:text-white rounded-xl font-semibold hover:bg-white/20 transition">
              Join as Project Owner
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white/50 dark:bg-gray-800/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose BuildBridge?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <FaHardHat size={40} />, title: 'For Contractors', desc: 'Find quality projects, manage steps, upload media, get paid securely.' },
              { icon: <FaBuilding size={40} />, title: 'For Owners', desc: 'Post projects, review proposals, approve milestones, track progress.' },
              { icon: <FaCheckCircle size={40} />, title: 'Legal & Secure', desc: 'Digital agreements, e‑signatures, escrow‑like payment steps.' }
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -8 }} className="glass p-8 rounded-2xl text-center backdrop-blur-md bg-white/80 dark:bg-gray-900/80 shadow-xl">
                <div className="text-blue-600 dark:text-blue-400 flex justify-center mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">About BuildBridge</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            BuildBridge was founded to simplify the construction project lifecycle. We connect project owners with vetted contractors, manage digital agreements, milestone approvals, and secure payments – all in one platform.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our mission is to bring transparency, efficiency, and trust to the construction industry. Whether you're a homeowner building your dream deck or a contractor looking for steady work, BuildBridge empowers you to succeed.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white/50 dark:bg-gray-800/50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-600 text-xl" />
                <span className="text-gray-700 dark:text-gray-300">support@buildbridge.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-blue-600 text-xl" />
                <span className="text-gray-700 dark:text-gray-300">+1 (800) 555-1234</span>
              </div>
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-600 text-xl" />
                <span className="text-gray-700 dark:text-gray-300">123 Construction Ave, Austin, TX 78701</span>
              </div>
            </div>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500" />
              <textarea rows="3" placeholder="Message" className="w-full px-4 py-3 rounded-xl border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"></textarea>
              <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="container mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">BuildBridge</h3>
            <p className="text-gray-400">Connecting contractors and project owners with trust and transparency.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/#about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/#contact" className="hover:text-white transition">Contact</Link></li>
              <li><Link to="/login" className="hover:text-white transition">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-white transition">Register</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="#" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-white transition">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-white transition">GitHub</a>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-500">
          &copy; {new Date().getFullYear()} BuildBridge. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default HomePage