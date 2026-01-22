import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-8 border-t border-white/10 bg-black/20">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <p className="flex items-center justify-center gap-2">
                    Made with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> by Yousef
                </p>
                <p className="text-sm mt-2 opacity-50">
                    &copy; {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer;
