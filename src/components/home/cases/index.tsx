import { CaseCard } from './case-card';
import { CasesContainer } from './cases-container';

export function CasesBlock() {
    return (
        <CasesContainer>
            <CaseCard
                to="/cases/billing"
                image="/images/cases/billing.svg"
                title="Биллинг SaaS"
                description="От краткого запроса до архитектуры биллинга SaaS"
            />
            <CaseCard
                to="/cases/more"
                image="/images/cases/more/moderation.webp"
                title="Море возможностей"
                description="Платформа грантовых конкурсов: от подачи заявки и модерации до оценки экспертами и выбора победителей"
            />
        </CasesContainer>
    );
}
