import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2 } from 'lucide-react';

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-white/10 bg-black/50"
        >
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Code2 className="text-primary w-6 h-6" />
                    <span className="text-xl font-bold text-white">Yousef<span className="text-primary">.dev</span></span>
                </div>

                <div className="flex items-center gap-6">
                    <a href="#work" className="text-gray-300 hover:text-white transition-colors">Work</a>
                    <a
                        href="https://github.com/backupyibrahim-cpu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all"
                    >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                    </a>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
