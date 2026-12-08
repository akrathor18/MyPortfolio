import { caseStudies } from '@/data/caseStudies';
import CaseStudy from '@/components/projectDetails/CaseStudy';
import { projectsData, projects } from '@/data/projects';
import Projecet404 from '@/components/Projecet404.jsx';
import './case-study.css';
export function generateStaticParams() {
    return projects.map((project) => ({
        projectId: project.id,
    }));
}

const SITE_URL = 'https://ashish-codes.web.app';

// Official docs links for technology badges
const techLinks = {
    'React': 'https://react.dev',
    'Next.js': 'https://nextjs.org/docs',
    'JavaScript': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    'TypeScript': 'https://www.typescriptlang.org/docs',
    'Tailwind CSS': 'https://tailwindcss.com/docs',
    'Node.js': 'https://nodejs.org/en/docs',
    'Express.js': 'https://expressjs.com',
    'Express': 'https://expressjs.com',
    'MongoDB': 'https://www.mongodb.com/docs',
    'MySQL': 'https://dev.mysql.com/doc',
    'PostgreSQL': 'https://www.postgresql.org/docs',
    'Prisma ORM': 'https://www.prisma.io/docs',
    'Prisma': 'https://www.prisma.io/docs',
    'Socket.IO': 'https://socket.io/docs',
    'JWT Authentication': 'https://jwt.io/introduction',
    'Google OAuth': 'https://developers.google.com/identity/protocols/oauth2',
    'GitHub OAuth': 'https://docs.github.com/en/apps/oauth-apps/building-oauth-apps',
    'Zustand': 'https://zustand-demo.pmnd.rs',
    'Mongoose': 'https://mongoosejs.com/docs',
    'SQLite': 'https://www.sqlite.org/docs.html',
    'Razorpay': 'https://razorpay.com/docs',
    'REST APIs': 'https://restfulapi.net',
    'WebSockets': 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
    'Firebase Hosting': 'https://firebase.google.com/docs/hosting',
    'Render': 'https://render.com/docs',
    'Git': 'https://git-scm.com/doc',
    'GitHub': 'https://docs.github.com',
    'Postman': 'https://learning.postman.com/docs',
    'VS Code': 'https://code.visualstudio.com/docs',
};

export async function generateMetadata({ params }) {
    const { projectId } = await params;
    const project = projectsData.find((p) => p.id === projectId);

    if (!project) {
        return {
            title: 'Project Not Found | Ashish Kumar',
            description: 'The project you are looking for does not exist.',
        };
    }

    // Keep title under 60 chars for Google
    const title = `${project.title} | Ashish Kumar`;
    const description = project.description; // concise, already short
    const pageUrl = `${SITE_URL}/projects/${project.id}`;
    const ogImage = `${SITE_URL}/og-image.png`; // always use the proper 1200x630 OG image

    return {
        title,
        description,
        keywords: [
            project.title,
            ...project.technologies,
            'Ashish Kumar',
            'Full Stack Developer',
            'Portfolio Project',
        ],
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            type: 'article',
            url: pageUrl,
            siteName: 'Ashish Kumar — Portfolio',
            title,
            description,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: `${project.title} — Ashish Kumar`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            site: '@iam_ashish_dev',
            creator: '@iam_ashish_dev',
            title,
            description,
            images: [ogImage],
        },
    };
}

export default async function ProjectDetail({ params }) {
    const { projectId } = await params;
    const index = projectsData.findIndex(project => project.id === projectId);
    if (index < 0) return <Projecet404 />;

    return <CaseStudy project={projectsData[index]} study={caseStudies[projectId]}
        previous={projectsData[index - 1]} next={projectsData[index + 1]} techLinks={techLinks} />;
}
