import { AboutMeContainer } from './about-me-container';
import { ServiceBadge } from './service-badge';

export function AboutMeBlock() {
    return (
        <AboutMeContainer>
            <div>
                <p className="text-sm tracking-[2px] text-primary uppercase font-medium">Обо мне</p>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] py-5">
                    Software Engineer
                </h2>
                <p className="text-xl text-primary py-1">
                    Работаю с продуктом напрямую: собираю требования, адаптирую архитектуру под
                    масштаб нагрузки, провожу постмортемы и менторирую команду.
                </p>
                <p className="text-xl text-primary py-1">Использую агентскую разработку и SDD.</p>
                <p className="text-xl text-primary py-1">
                    Строю инженерную культуру через code review, ADR, линтинг и тесты (кубки и
                    пирамиды тестирования).
                </p>
                <p className="text-xl text-primary py-1">
                    Проектирую надёжные распределённые бэкенды (NestJS, PostgreSQL, Redis) и
                    BFF-слои.
                </p>
                <p className="text-xl text-primary py-1">
                    Автоматизирую CI/CD (GitHub Actions, GitLab CI, Docker).
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <p className="text-sm tracking-[2px] text-primary uppercase font-medium">Навыки</p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                    <ServiceBadge>Agentic programming</ServiceBadge>
                    <ServiceBadge>Архитектура</ServiceBadge>
                    <ServiceBadge>RAG</ServiceBadge>
                    <ServiceBadge>NestJS</ServiceBadge>
                    <ServiceBadge>Node.js</ServiceBadge>
                    <ServiceBadge>PostgreSQL</ServiceBadge>
                    <ServiceBadge>Redis</ServiceBadge>
                    <ServiceBadge>TypeScript</ServiceBadge>
                    <ServiceBadge>React</ServiceBadge>
                    <ServiceBadge>Frontend-архитектура</ServiceBadge>
                    <ServiceBadge>Docker</ServiceBadge>
                    <ServiceBadge>CI/CD</ServiceBadge>
                    <ServiceBadge>REST</ServiceBadge>
                    <ServiceBadge>RxJs</ServiceBadge>
                    <ServiceBadge>GIT</ServiceBadge>
                    <ServiceBadge>UX</ServiceBadge>
                </div>
            </div>
        </AboutMeContainer>
    );
}
