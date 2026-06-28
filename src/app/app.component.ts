import { NgFor, NgIf } from '@angular/common';
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface ExperienceItem {
  company: string;
  period: string;
  role: string;
  detail: string;
  accent: string;
  logo: string;
}

interface SkillGroup {
  category: string;
  mark: string;
  accent: string;
  skills: string[];
}

interface ProjectItem {
  name: string;
  tagline: string;
  stack: string;
  visual: string;
}

@Component({
  selector: 'app-root',
  imports: [NgFor, NgIf, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  isScrolled = false;
  menuOpen = false;
  isDark = false;
  scrollProgress = 0;
  activeExperienceIndex = 0;
  cursorX = -100;
  cursorY = -100;

  private revealObserver: IntersectionObserver | null = null;

  navItems: NavItem[] = [
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'portfolio', label: 'Portfolio', href: '#portfolio' }
  ];

  experiences: ExperienceItem[] = [
    {
      company: 'Accenture',
      period: 'Oct 2025 - Present',
      role: 'Packaged App Development Senior Analyst',
      detail: 'Architecting and delivering enterprise application software solutions, integrating complex data workflows, and optimizing system architectures for performance and scale.',
      accent: '#286f6c',
      logo: 'accenture.webp'
    },
    {
      company: 'Secure Meters',
      period: 'Jan 2022 - Oct 2025',
      role: 'Senior Developer Application Software',
      detail: 'Led development of large-scale energy accounting systems, engineering robust APIs with C#, .NET MVC, and PostgreSQL, while automating critical business reporting workflows.',
      accent: '#f2704e',
      logo: 'secure.jpg'
    },
    {
      company: 'PHP Poets IT Solutions Private Limited',
      period: 'Aug 2021 - Oct 2021',
      role: 'Frontend Developer Intern',
      detail: 'Redesigned and implemented responsive frontend interfaces using HTML5, CSS3, Bootstrap, and JavaScript to deliver polished, cross-browser compatible user experiences.',
      accent: '#eec048',
      logo: 'php.png'
    }
  ];

  skillGroups: SkillGroup[] = [
    {
      category: 'Languages',
      mark: '01',
      accent: '#286f6c',
      skills: ['C#', 'Java', 'JavaScript', 'HTML/CSS']
    },
    {
      category: 'Backend',
      mark: '02',
      accent: '#f2704e',
      skills: ['.NET', 'ASP.NET MVC', 'ASP.NET Web API', 'RabbitMQ']
    },
    {
      category: 'Frontend',
      mark: '03',
      accent: '#eec048',
      skills: ['Angular', 'Ajax', 'Bootstrap', 'Devexpress']
    },
    {
      category: 'Data',
      mark: '04',
      accent: '#3a9996',
      skills: ['PostgreSQL', 'MySQL', 'Oracle Agile PLM']
    },
    {
      category: 'Tools',
      mark: '05',
      accent: '#0d2f3f',
      skills: ['GIT', 'Visual Studio 2022', 'Postman', 'Coverity']
    }
  ];

  projects: ProjectItem[] = [
    {
      name: 'CodeDitor',
      tagline: 'A fast online code editor for prototyping and sharing web ideas.',
      stack: 'React / HTML / CSS / JS',
      visual: 'visual-code'
    },
    {
      name: 'ChatRoom',
      tagline: 'Real-time messaging rooms with live channels and collaborative boards.',
      stack: 'React / Node.js / Socket.io',
      visual: 'visual-chat'
    },
    {
      name: 'Energy Accounting',
      tagline: 'Operational screens for energy accounting workflows and reporting.',
      stack: '.NET / PostgreSQL / RabbitMQ',
      visual: 'visual-data'
    }
  ];

  ngOnInit(): void {
    // Restore persisted theme
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDark = true;
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Set up scroll-reveal observer
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    // Observe after a tick so DOM is ready
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        this.revealObserver?.observe(el);
      });
      this.updateExperienceHistory();
    }, 100);
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollTop = window.scrollY;
    this.isScrolled = scrollTop > 0;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    this.updateExperienceHistory(scrollTop);
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateExperienceHistory();
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.cursorX = e.clientX;
    this.cursorY = e.clientY;
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    if (this.isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  private updateExperienceHistory(scrollTop = window.scrollY): void {
    const section = document.getElementById('experience');
    if (!section || this.experiences.length === 0) {
      return;
    }

    const sectionTop = section.getBoundingClientRect().top + scrollTop;
    const scrollStart = sectionTop - window.innerHeight * 0.6;
    const scrollEnd = sectionTop + section.offsetHeight - window.innerHeight * 0.45;
    const distance = Math.max(scrollEnd - scrollStart, 1);
    const progress = Math.min(Math.max((scrollTop - scrollStart) / distance, 0), 1);

    this.activeExperienceIndex = Math.min(
      this.experiences.length - 1,
      Math.floor(progress * this.experiences.length)
    );
  }
}
