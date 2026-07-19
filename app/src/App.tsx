import './App.css';
import { projects } from './gallery-data';

const getStatusClassName = (status: string) => {
	if (/prototype|progress/i.test(status)) {
		return 'project-card__status project-card__status--accent';
	}

	if (/working|playable|ready|built|shipped/i.test(status)) {
		return 'project-card__status project-card__status--primary';
	}

	return 'project-card__status project-card__status--neutral';
};

export default function App() {
	return (
		<main className="gallery-page">
			<section className="gallery">
				<div className="gallery__heading">
					<p className="gallery__eyebrow">Main gallery</p>
					<h1>Projects worth opening.</h1>
					<p className="gallery__copy">
						No hero, no images yet, no extra sections. Just the project cards.
					</p>
				</div>

				<div className="gallery__grid">
					{projects.map((project) => (
						<article key={project.title} className="project-card">
							<div className="project-card__meta">
								<p className="project-card__track">{project.track}</p>
								<span className={getStatusClassName(project.status)}>{project.status}</span>
							</div>

							<h2>{project.title}</h2>
							<p className="project-card__summary">{project.summary}</p>

							<ul className="project-card__stack" aria-label={`${project.title} stack`}>
								{project.stack.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>

							<div className="project-card__links" aria-label={`${project.title} links`}>
								{project.links.map((link, index) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noreferrer"
										className={index === 0 ? 'project-card__link project-card__link--primary' : 'project-card__link'}
									>
										{link.label}
									</a>
								))}
							</div>
						</article>
					))}
				</div>
			</section>
		</main>
	);
}
