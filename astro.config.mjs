// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'My Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: 'Inicio',
					items: [
						{ label: 'Bienvenida', slug: 'intro/welcome' },
						{ label: 'Cómo usar este Roadmap', slug: 'intro/how-to-use' },
						{ label: 'De CodeIgniter a Laravel', slug: 'intro/codeigniter-to-laravel' },
					],
				},
				{
					label: 'Level 1 — Beginner',
					items: [
						{ label: 'Introducción', slug: 'level-1/00-intro' },
						{ label: '1. Instalación y Configuración', slug: 'level-1/01-installation' },
						{ label: '2. Routing y Controllers', slug: 'level-1/02-routing-controllers' },
						{ label: '3. Blade Templates', slug: 'level-1/03-blade' },
						{ label: '4. Autenticación Básica', slug: 'level-1/04-authentication' },
						{ label: '5. Base de Datos y Eloquent', slug: 'level-1/05-database' },
						{ label: '6. CRUD Completo', slug: 'level-1/06-crud' },
						{ label: 'Proyecto: Blog Personal', slug: 'level-1/project' },
						{ label: ' Checklist Level 1', slug: 'level-1/checklist' },
					],
				},
				{
					label: 'Level 2 — Junior Developer',
					items: [
						{ label: 'Introducción', slug: 'level-2/00-intro' },
						{ label: '1. Middleware', slug: 'level-2/01-middleware' },
						{ label: '2. Database Avanzado', slug: 'level-2/02-database-advanced' },
						{ label: '3. Auth y Autorización Avanzada', slug: 'level-2/03-auth-advanced' },
						{ label: '4. File Uploads Avanzado', slug: 'level-2/04-file-uploads' },
						{ label: '5. Desarrollo de APIs', slug: 'level-2/05-api-development' },
						{ label: '6. Debugging y Errores', slug: 'level-2/06-debugging' },
						{ label: '7. Email y Notificaciones', slug: 'level-2/07-email-notifications' },
						{ label: '8. Testing Fundamentos', slug: 'level-2/08-testing' },
						{ label: '9. Localización Multi-idioma', slug: 'level-2/09-localization' },
						{ label: '10. Git y Deployment', slug: 'level-2/10-deployment' },
						{ label: 'Proyecto: Simple CRM', slug: 'level-2/project' },
						{ label: 'Checklist Level 2', slug: 'level-2/checklist' },
					],
				},
				{
					label: 'Level 3 — Full-Stack Developer',
					items: [
						{ label: 'Introducción', slug: 'level-3/00-intro' },
						{ label: '1. Frontend Moderno con Laravel', slug: 'level-3/01-frontend-fundamentals' },
						{ label: '2. Elección de Stack', slug: 'level-3/02-stack-selection' },
						{ label: '3. VILT Stack (Vue + Inertia)', slug: 'level-3/03-vilt-stack' },
						{ label: '4. RILT Stack (React + Inertia)', slug: 'level-3/04-rilt-stack' },
						{ label: '5. TALL Stack (Livewire + Alpine)', slug: 'level-3/05-tall-stack' },
						{ label: '6. Filament Admin Panels', slug: 'level-3/06-filament' },
						{ label: '7. Laravel API + SPA', slug: 'level-3/07-api-spa' },
						{ label: '8. Laravel API + Mobile', slug: 'level-3/08-api-mobile' },
						{ label: 'Proyecto: Full SaaS App', slug: 'level-3/project' },
						{ label: 'Checklist Level 3', slug: 'level-3/checklist' },
					],
				},
				{
				label: 'Level 4 — Mid-Level',
					items: [
						{ label: 'Introducción', slug: 'level-4/00-intro' },
						{ label: '1. Routing Avanzado', slug: 'level-4/01-routing-advanced' },
						{ label: '2. Eloquent Dominio Total', slug: 'level-4/02-eloquent-mastery' },
						{ label: '3. Blade Avanzado', slug: 'level-4/03-blade-advanced' },
						{ label: '4. Eventos y Listeners', slug: 'level-4/04-events-listeners' },
						{ label: '5. APIs Externas', slug: 'level-4/05-external-apis' },
						{ label: '6. Artisan y Scheduling', slug: 'level-4/06-artisan-scheduling' },
						{ label: '7. Caching y Performance', slug: 'level-4/07-caching' },
						{ label: '8. Real-Time y Broadcasting', slug: 'level-4/08-broadcasting' },
						{ label: '9. Jobs y Queues', slug: 'level-4/09-jobs-queues' },
						{ label: '10. API Avanzado', slug: 'level-4/10-api-advanced' },
						{ label: '11. Pagos e Integraciones', slug: 'level-4/11-payments' },
						{ label: '12. Testing Avanzado', slug: 'level-4/12-testing-advanced' },
						{ label: '13. Full-Text Search', slug: 'level-4/13-search' },
						{ label: '14. Packages y Open Source', slug: 'level-4/14-packages' },
						{ label: 'Proyecto: Enterprise Modular', slug: 'level-4/project' },
						{ label: 'Checklist Level 4', slug: 'level-4/checklist' },
					],
				},
				{
				label: 'Level 5 — Senior Developer',
					items: [
						{ label: 'Introducción', slug: 'level-5/00-intro' },
						{ label: '1. Design Patterns', slug: 'level-5/01-design-patterns' },
						{ label: '2. SOLID en Laravel', slug: 'level-5/02-solid' },
						{ label: '3. Código Escalable', slug: 'level-5/03-scalable-code' },
						{ label: '4. Refactoring y Mantenibilidad', slug: 'level-5/04-refactoring' },
						{ label: '5. Best Practices y Standards', slug: 'level-5/05-best-practices' },
						{ label: '6. Arquitectura de Datos', slug: 'level-5/06-data-architecture' },
						{ label: '7. Optimización de BD', slug: 'level-5/07-db-optimization' },
						{ label: '8. Múltiples Bases de Datos', slug: 'level-5/08-multiple-databases' },
						{ label: '9. High-Traffic Projects', slug: 'level-5/09-high-traffic' },
						{ label: '10. Code Quality y Testability', slug: 'level-5/10-code-quality' },
						{ label: '11. CI/CD Profesional', slug: 'level-5/11-cicd' },
						{ label: 'Proyecto: Scalable Enterprise', slug: 'level-5/project' },
						{ label: 'Checklist Level 5', slug: 'level-5/checklist' },
					],
				},
			],
		}),
	],
});
