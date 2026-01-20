export interface Project {
    id: string;
    title: string;
    description: string;
    role: string;
    tech: string[];
    type: 'Mobile' | 'Web' | 'Full Stack' | 'IA/CV';
    link?: string;
    github?: string;
    details: string[];
}

export const projects: Project[] = [
    {
        id: 'skywatch',
        title: 'Skywatch - Sistema ML/CV',
        description: 'Sistema completo de Machine Learning e Visão Computacional com integração de múltiplas tecnologias de IA.',
        role: 'Desenvolvedor Completo',
        tech: ['Python', 'YOLO', 'Face Recognition', 'PaddleOCR', 'EasyOCR', 'RTSP'],
        type: 'IA/CV',
        details: [
            'Desenvolvi o projeto inteiro do zero, integrando diversos modelos de IA.',
            'Implementei reconhecimento facial e leitura de caracteres (OCR) com PaddleOCR e EasyOCR.',
            'Criei sistema de monitoramento de câmeras via RTSP integrado com detecção de objetos YOLO.'
        ]
    },
    {
        id: 'proj-cam',
        title: 'Proj Cam - TV PWA',
        description: 'Sistema de Televisão desenvolvido como Progressive Web App (PWA) moderno.',
        role: 'Desenvolvedor Completo',
        tech: ['React', 'PWA', 'Shadcn UI', 'Radix UI', 'Vite'],
        type: 'Full Stack',
        details: [
            'Desenvolvi o sistema completo sozinho, focando em performance e experiência do usuário.',
            'Implementei como PWA para funcionar como um aplicativo nativo em dispositivos compatíveis.',
            'Utilizei bibliotecas modernas de UI como Shadcn e Radix para uma interface polida.'
        ]
    },
    {
        id: 'financas',
        title: 'Gerenciador Financeiro',
        description: 'Aplicação Web e Mobile completa para controle financeiro pessoal.',
        role: 'Desenvolvedor Completo',
        tech: ['React', 'Capacitor', 'TypeScript', 'Tailwind', 'Vite'],
        type: 'Full Stack',
        details: [
            'Construí a aplicação inteira do zero, tanto a versão Web quanto a Mobile.',
            'Utilizei Capacitor para criar a versão Android nativa a partir do código React.',
            'Desenvolvi interfaces intuitivas para gestão de receitas e despesas.'
        ]
    },
    {
        id: 'sigs',
        title: 'SIGS - Telemedicina',
        description: 'Sistema de saúde corporativo com funcionalidades avançadas de atendimento remoto.',
        role: 'Contribuidor Principal',
        tech: ['Angular 15', 'Ionic', 'Agora SDK', 'PHP', 'WhatsApp API'],
        type: 'Full Stack',
        details: [
            'Implementei todo o fluxo de vídeo-chamada para atendimento médico no Site (Web) e no App.',
            'Desenvolvi o Backend necessário para suportar as funcionalidades de vídeo.',
            'Criei um sistema de automação que envia mensagens via WhatsApp para o paciente confirmando agendamentos.'
        ]
    },
    {
        id: 'exa-cloud',
        title: 'Exa Cloud',
        description: 'Customização e melhoria do cliente Android para nuvem corporativa.',
        role: 'Engenheiro Android',
        tech: ['Android Nativo', 'Java/Kotlin', 'Sentry', 'Google Analytics'],
        type: 'Mobile',
        details: [
            'Construi interfaces novas e ajudei a definir fluxos de usuário, como o Onboarding.',
            'Implementei ferramentas de analíticos e observabilidade (Sentry, Google Analytics) no app.',
            'Consumi APIs para melhorar a integração do fluxo Android e fiz ajustes finos nas telas.'
        ]
    },
    {
        id: 'ambiental',
        title: 'Sistema Ambiental',
        description: 'Manutenção e expansão de funcionalidades em sistema de gestão ambiental.',
        role: 'Front-end & Manutenção',
        tech: ['React', 'PHP', 'Legacy Systems'],
        type: 'Web',
        details: [
            'Construí novas interfaces, incluindo modais complexos para gerenciamento ambiental.',
            'Atuei na manutenção contínua do projeto, garantindo estabilidade.',
            'Colaborei na migração e ajustes de funcionalidades legadas.'
        ]
    }
];
