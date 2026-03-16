import type { PortfolioData } from '../domain/types'

export const portfolioData: PortfolioData = {
  developer: {
    name: 'Gabriel Silva',
    title: 'Analista de Sistemas Sênior',
    bio: 'Profissional com mais de 10 anos de experiência em análise e desenvolvimento de sistemas corporativos. Especialista em arquitetura de software, integração de sistemas e transformação digital. Apaixonado por resolver problemas complexos com soluções elegantes e escaláveis.',
    photoUrl: '/photo.jpg',
  },
  tabs: [
    { id: 'about', label: 'Sobre Mim' },
    { id: 'experience', label: 'Experiência Profissional' },
    { id: 'skills', label: 'Habilidades' },
    { id: 'contact', label: 'Contato' },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'TechCorp Solutions',
      title: 'Analista de Sistemas Sênior',
      period: 'Mar 2022 – Presente',
      description: 'Liderança técnica na modernização de sistemas legados, migrando aplicações monolíticas para arquitetura de microsserviços. Responsável pela definição de padrões de desenvolvimento e revisão de código para equipe de 8 desenvolvedores. Implementação de pipelines CI/CD que reduziram o tempo de deploy em 60%.',
    },
    {
      id: 'exp-2',
      company: 'DataFlow Sistemas',
      title: 'Analista de Sistemas Pleno',
      period: 'Jan 2019 – Fev 2022',
      description: 'Análise de requisitos e modelagem de soluções para clientes do setor financeiro. Desenvolvimento de integrações entre sistemas bancários utilizando APIs REST e mensageria. Atuação direta com stakeholders para traduzir necessidades de negócio em especificações técnicas.',
    },
    {
      id: 'exp-3',
      company: 'WebDev Consultoria',
      title: 'Desenvolvedor Full Stack',
      period: 'Jun 2016 – Dez 2018',
      description: 'Desenvolvimento de aplicações web corporativas utilizando Java no backend e Angular no frontend. Participação ativa em projetos de e-commerce e sistemas de gestão para pequenas e médias empresas. Introdução de práticas ágeis na equipe de desenvolvimento.',
    },
    {
      id: 'exp-4',
      company: 'StartUp Digital',
      title: 'Desenvolvedor Júnior',
      period: 'Jan 2014 – Mai 2016',
      description: 'Início da carreira profissional desenvolvendo aplicações web com PHP e JavaScript. Manutenção de sistemas legados e desenvolvimento de novas funcionalidades. Primeiro contato com metodologias ágeis e versionamento de código com Git.',
    },
  ],
  skillGroups: [
    {
      id: 'technical',
      label: 'Técnicas',
      skills: [
        { name: 'Análise de Requisitos' },
        { name: 'Arquitetura de Software' },
        { name: 'Modelagem de Dados' },
        { name: 'API Design' },
        { name: 'TypeScript' },
        { name: 'Java' },
        { name: 'SQL' },
        { name: 'Microsserviços' },
      ],
    },
    {
      id: 'tools',
      label: 'Ferramentas',
      skills: [
        { name: 'Git' },
        { name: 'Docker' },
        { name: 'PostgreSQL' },
        { name: 'Jenkins' },
        { name: 'Jira' },
        { name: 'Figma' },
        { name: 'VS Code' },
      ],
    },
  ],
  contactLinks: [
    {
      id: 'whatsapp',
      type: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/5511999999999',
    },
    {
      id: 'email',
      type: 'email',
      label: 'gabriel@email.com',
      href: 'mailto:gabriel@email.com',
    },
    {
      id: 'github',
      type: 'github',
      label: 'GitHub',
      href: 'https://github.com/gabrielsilva',
    },
    {
      id: 'linkedin',
      type: 'linkedin',
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/gabrielsilva',
    },
  ],
}
