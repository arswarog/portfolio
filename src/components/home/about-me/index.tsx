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
                    Software Engineer с опытом разработки более 10 лет. Специализируюсь на
                    проектировании архитектуры приложений, управлении технической сложностью и
                    повышении эффективности разработки.
                </p>
                <p className="text-xl text-primary py-1">
                    Умею превращать разрозненные технические решения в целостные, сопровождаемые
                    системы. Рассматриваю задачи комплексно: от потребностей бизнеса и
                    пользовательских сценариев до архитектуры, реализации и эксплуатации.
                </p>
                <p className="text-xl text-primary py-1">
                    Имею опыт технического лидерства, развития инженерных практик, создания
                    инструментов для продуктовых команд и взаимодействия с руководителями бизнеса в
                    качестве технического эксперта.
                </p>
                <p className="text-xl text-primary py-1">
                    Особенно интересны задачи, требующие самостоятельного принятия технических
                    решений, системного мышления и ответственности за конечный результат.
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
