// src/components/layout/Footer.jsx
const Footer = () => {
  return (
    <footer className="fixed bottom-0 right-0 left-72 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-800 py-2 px-6 text-center text-sm text-gray-500 dark:text-gray-400 z-10">
      © {new Date().getFullYear()} BuildBridge. All rights reserved.
    </footer>
  )
}

export default Footer