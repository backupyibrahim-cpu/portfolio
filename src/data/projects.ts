export interface Project {
    id: string;
    title: string;
    description: string;
    url: string;
    tags: string[];
}

export const projects: Project[] = [
    {
        id: 'honest-eats',
        title: 'Honest Scarborough Eats',
        description: 'A dedicated platform for local food exploration in Scarborough.',
        url: 'https://honest-scarborough-eats.vercel.app',
        tags: ['Next.js', 'React', 'Tailwind']
    },
    {
        id: 'honest-orders',
        title: 'Honest Scarborough Orders',
        description: 'Streamlined ordering system for the Scarborough Eats ecosystem.',
        url: 'https://honest-scarborough-orders.vercel.app',
        tags: ['React', 'Stripe', 'Node.js']
    },
    {
        id: 'sweet-orders',
        title: 'Sweet Order System',
        description: 'A delightful ordering experience for desserts and sweets.',
        url: 'https://sweet-order-system.vercel.app',
        tags: ['Vite', 'React', 'Framer Motion']
    },
    {
        id: 'ali-barber',
        title: "Ali Barber's Charm",
        description: 'Modern booking and display site for a premium barber shop.',
        url: 'https://ali-barber-s-charm.vercel.app',
        tags: ['React', 'Booking System', 'UI/UX']
    },
    {
        id: 'lapinoz',
        title: 'Lapinoz Menu Master',
        description: 'Interactive menu management and display for Lapinoz.',
        url: 'https://lapinoz-menu-master.vercel.app',
        tags: ['Menu System', 'React', 'TypeScript']
    },
    {
        id: 'dessert-delights',
        title: 'Dessert Delights Display',
        description: 'Showcasing the finest desserts with mouth-watering visuals.',
        url: 'https://dessert-delights-display.vercel.app',
        tags: ['Gallery', 'Animations', 'React']
    },
    {
        id: 'mkvl-fancy',
        title: 'MKVL Fancy Rest',
        description: 'A high-end restaurant experience brought to the web.',
        url: 'https://mkvlfancyrest.vercel.app',
        tags: ['Fine Dining', 'React', 'Design']
    },
    {
        id: 'elegance-replica',
        title: 'Remix of Elegance Replica',
        description: 'A faithful and modern replica of the Elegance design system.',
        url: 'https://remix-of-elegance-replica.vercel.app',
        tags: ['Remix', 'UI Replica', 'Tailwind']
    }
];
