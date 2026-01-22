import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';
import { projects } from './data/projects';

function App() {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
            <Navbar />

            <main>
                <Hero />

                <section id="work" className="py-24 bg-secondary/20">
                    <div className="container mx-auto px-6">
                        <div className="mb-16 text-center">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
                            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default App;
