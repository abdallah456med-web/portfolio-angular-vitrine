
import { Component } from '@angular/core';


interface Skill {
  title: string;
  level: string;
  items: string[];
}

interface Project {
  title: string;
  category: string;
  status: string;
  description: string;
  tech: string[];
  image: string;
  imageAlt?: string;
  featured?: boolean;
  demoUrl?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html'
})
export class AppComponent {

  dark = true;
  menuOpen = false;

  constructor() {
    this.dark = document.documentElement.dataset['theme'] !== 'light';
  }

  toggleTheme(): void {
    this.dark = !this.dark;

    const theme = this.dark ? 'dark' : 'light';
    document.documentElement.dataset['theme'] = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Le thème reste utilisable lorsque le stockage est indisponible.
    }
  }

  focusSection(id: string): void {
    document.getElementById(id)?.focus({ preventScroll: true });
  }

  closeMenu(trigger: HTMLButtonElement): void {
    if (this.menuOpen) {
      this.menuOpen = false;
      trigger.focus();
    }
  }
  links = [
    { label: 'Accueil', id: 'accueil' },
    { label: 'À propos', id: 'a-propos' },
    { label: 'Compétences', id: 'competences' },
    { label: 'Projets', id: 'projets' },
    { label: 'Parcours', id: 'parcours' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' }
  ];

  skills: Skill[] = [

    {
      title: 'Développement Backend',
      level: 'Compétences principales',
      items: [
        'Java 21',
        'Spring Boot',
        'API REST',
        'JPA / Hibernate',
        'Spring Security',
        'JWT',
        'OpenAPI',
        'API-First'
      ]
    },

    {
      title: 'Développement Frontend',
      level: 'Pratique en projets et notions fondamentales',
      items: [
        'Angular 17',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Bootstrap'
      ]
    },

    {
      title: 'Java EE / Jakarta EE',
      level: 'Pratique académique',
      items: [
        'Jakarta EE',
        'Servlets',
        'JSF',
        'PrimeFaces',
        'JSP',
        'JSTL',
        'GlassFish',
        'Maven'
      ]
    },

    {
      title: 'Bases de données',
      level: 'Pratique académique et projets',
      items: [
        'MySQL',
        'SQL Server',
        'SQL',
        'T-SQL',
        'Procédures stockées'
      ]
    },

    {
      title: 'PHP et développement serveur',
      level: 'Notions fondamentales',
      items: [
        'PHP',
        'PHP orienté objet',
        'PDO',
        'Sessions',
        'Cookies'
      ]
    },

    {
      title: 'Développement Desktop',
      level: 'Notions fondamentales',
      items: [
        'C#',
        '.NET',
        'Windows Forms'
      ]
    },

    {
      title: 'Processus métier',
      level: 'Apprentissage académique',
      items: [
        'BPMN',
        'Camunda 8',
        'Modélisation des processus',
        'Automatisation des processus métier'
      ]
    },

    {
      title: 'Analyse et conception logicielle',
      level: 'Pratique académique et projets',
      items: [
        'UML',
        'Merise',
        'Processus Unifié',
        'Architecture en couches',
        'MVC',
        'API-First'
      ]
    },

    {
      title: 'Persistance et outils Backend',
      level: 'Technologies abordées en projets',
      items: [
        'MapStruct',
        'Flyway',
        'Hibernate',
        'Maven'
      ]
    },

    {
      title: 'Systèmes Windows Server',
      level: 'Travaux pratiques',
      items: [
        'Windows Server',
        'AD DS',
        'DNS',
        'DHCP',
        'GPO',
        'SMB',
        'IIS',
        'FTP',
        'RAID',
        'Sauvegarde',
        'hMailServer'
      ]
    },

    {
      title: 'Linux et virtualisation',
      level: 'Travaux pratiques',
      items: [
        'Linux',
        'Debian',
        'Ubuntu',
        'Bind9',
        'Apache2',
        'ISC DHCP Server',
        'VMware',
        'VirtualBox'
      ]
    },

    {
      title: 'Management de projet',
      level: 'Formation universitaire et pratique',
      items: [
        'Microsoft Project',
        'Planification',
        'Diagramme de Gantt',
        'Décomposition des tâches',
        'Coordination',
        'Gestion de projet'
      ]
    },

    {
      title: 'Outils de développement et tests',
      level: 'Pratique en projets',
      items: [
        'Git',
        'GitHub',
        'Postman',
        'Swagger',
        'WireMock'
      ]
    },

    {
      title: 'Environnements de développement',
      level: 'Outils utilisés',
      items: [
        'Visual Studio Code',
        'IntelliJ IDEA',
        'Eclipse',
        'NetBeans',
        'Visual Studio'
      ]
    },

    {
      title: 'Communication et leadership',
      level: 'Pratique associative',
      items: [
        'Leadership',
        'Travail en équipe',
        'Communication professionnelle',
        'Coordination',
        'Organisation',
        'Prise de parole en public'
      ]
    }

  ];

  filter = 'Tous';

  projects: Project[] = [

    {
      title: 'Parcours IPG/ISTI',
      category: 'Développement',
      status: 'Mémoire de Licence 3 · En cours · Non déployé',

      description:
        'Conception et développement d’une plateforme d’orientation et de suivi des alumni, permettant ' +
        'le suivi des parcours professionnels des diplômés. ' +
        'Le projet vise à aider les futurs étudiants à choisir leur ' +
        'filière et les étudiants inscrits à préciser leur projet ' +
        'professionnel grâce aux témoignages des alumni.',

      tech: [
        'Java',
        'Spring Boot',
        'Angular',
        'MySQL',
        'UML',
        'API REST',
        'Processus Unifié'
      ],

      image: '',
      imageAlt: 'Page d’accueil de la plateforme d’orientation Parcours IPG/ISTI',
      featured: true
    },

    {
      title: 'IPG-ISTI Fitness Club',
      category: 'Développement',
      status: 'Projet de stage — Travail en équipe',

      description:
        'Développement et intégration du backend d’une application ' +
        'de gestion de salle de sport. Contribution aux modules ' +
        'Membres, Types d’abonnement et Abonnements, aux opérations ' +
        'CRUD, à l’authentification JWT et à la documentation OpenAPI. ' +
        'Participation également à une partie du frontend Angular.',

      tech: [
        'Java',
        'Spring Boot',
        'Angular 17',
        'JPA',
        'JWT',
        'OpenAPI',
        'WireMock'
      ],

      image: '',
      imageAlt: 'Page d’accueil publique du site IPG-ISTI Fitness Club',
      featured: true,
      demoUrl: 'https://gestion-salle-sport-frontend.onrender.com/accueil'
    },

    {
      title: 'Gestion des étudiants et des bourses',
      category: 'Développement',
      status: 'Projet académique',

      description:
        'Application web de gestion des étudiants et des bourses, ' +
        'avec développement d’une API REST, intégration HTTP, ' +
        'navigation Angular et configuration des échanges entre ' +
        'le frontend et le backend.',

      tech: [
        'Java 21',
        'Spring Boot',
        'Angular',
        'MySQL',
        'API REST',
        'CORS'
      ],

      image: ''
    },

    {
      title: 'Application de gestion des étudiants — Jakarta EE',
      category: 'Développement',
      status: 'Projet académique avec soutenance',

      description:
        'Conception et développement d’une application de gestion ' +
        'des étudiants et des filières. Mise en œuvre des opérations ' +
        'CRUD, de la persistance des données et du déploiement ' +
        'sur le serveur GlassFish.',

      tech: [
        'Jakarta EE',
        'JSF',
        'PrimeFaces',
        'JPA',
        'MySQL',
        'Maven',
        'GlassFish'
      ],

      image: ''
    },

    {
      title: 'Gestion de bibliothèque',
      category: 'Processus métier',
      status: 'Projet académique',

      description:
        'Application de gestion des livres, des membres et des ' +
        'emprunts, associée à l’étude de la modélisation du ' +
        'processus métier d’emprunt avec BPMN et Camunda 8.',

      tech: [
        'Java',
        'Spring Boot',
        'MySQL',
        'BPMN',
        'Camunda 8'
      ],

      image: ''
    },

    {
      title: 'Simulateur d’épargne bancaire',
      category: 'Développement',
      status: 'Travaux pratiques Java EE',

      description:
        'Réalisation d’un simulateur d’épargne bancaire dans ' +
        'le cadre des travaux pratiques de développement Java EE.',

      tech: [
        'Java',
        'Java EE'
      ],

      image: ''
    },

    {
      title: 'Application de gestion commerciale',
      category: 'Développement',
      status: 'Travaux pratiques Java EE',

      description:
        'Réalisation d’une application de gestion commerciale ' +
        'dans le cadre de l’apprentissage du développement Java EE.',

      tech: [
        'Java',
        'Java EE'
      ],

      image: ''
    },

    {
      title: 'Authentification et envoi d’e-mails',
      category: 'Développement',
      status: 'Travaux pratiques',

      description:
        'Réalisation d’un formulaire d’authentification intégrant ' +
        'une fonctionnalité d’envoi d’e-mails.',

      tech: [
        'Java',
        'Java EE',
        'Authentification'
      ],

      image: ''
    },

    {
      title: 'Infrastructure de messagerie d’entreprise',
      category: 'Systèmes et réseaux',
      status: 'Laboratoire académique',

      description:
        'Mise en place d’une infrastructure de messagerie avec ' +
        'hMailServer dans un environnement virtualisé. Configuration ' +
        'des services réseau, du domaine Active Directory et ' +
        'sécurisation des échanges avec SSL/TLS et DKIM.',

      tech: [
        'Windows Server',
        'hMailServer',
        'AD DS',
        'DNS',
        'DHCP',
        'SSL/TLS',
        'DKIM',
        'VMware'
      ],

      image: ''
    },

    {
      title: 'Administration Windows Server',
      category: 'Systèmes et réseaux',
      status: 'Projet pratique',

      description:
        'Configuration d’une infrastructure Windows Server ' +
        'comprenant un contrôleur de domaine, des services DNS ' +
        'et DHCP, l’intégration de postes clients et la gestion ' +
        'des autorisations de partage de fichiers.',

      tech: [
        'Windows Server',
        'Windows 11',
        'AD DS',
        'DNS',
        'DHCP',
        'SMB',
        'NTFS',
        'VMware'
      ],

      image: ''
    },

    {
      title: 'Construction d’un château d’eau',
      category: 'Management de projet',
      status: 'Simulation académique',

      description:
        'Planification prévisionnelle d’un projet de construction ' +
        'de château d’eau avec Microsoft Project. Décomposition ' +
        'du projet en sept phases principales, estimation des ' +
        'durées, organisation des tâches et réalisation du ' +
        'diagramme de Gantt. Les dates de 2022 correspondent ' +
        'au calendrier de simulation.',

      tech: [
        'Microsoft Project',
        'Diagramme de Gantt',
        'Planification',
        'Gestion de projet'
      ],

      image: '',
      imageAlt: 'Diagramme de Gantt des sept phases de construction du château d’eau dans Microsoft Project',
      featured: true
    }

  ];

  readonly categories = ['Tous', ...new Set(this.projects.map(project => project.category))]
    .map(label => ({
      label,
      count: label === 'Tous'
        ? this.projects.length
        : this.projects.filter(project => project.category === label).length
    }));

  readonly orderedProjects = [
    ...this.projects.filter(project => project.featured),
    ...this.projects.filter(project => !project.featured)
  ];

  get visibleProjects(): Project[] {
    return this.filter === 'Tous'
      ? this.orderedProjects
      : this.orderedProjects.filter(project => project.category === this.filter);
  }

  trackProject(_index: number, project: Project): string {
    return project.title;
  }

}
