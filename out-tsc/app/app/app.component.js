import { NgFor, NgIf } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import * as i0 from "@angular/core";
function AppComponent_li_9_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li")(1, "a", 93);
    i0.ɵɵlistener("click", function AppComponent_li_9_Template_a_click_1_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeMenu()); });
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", item_r3.href, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r3.label);
} }
function AppComponent__svg_svg_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 18);
    i0.ɵɵelement(1, "circle", 94)(2, "line", 95)(3, "line", 96)(4, "line", 97)(5, "line", 98)(6, "line", 99)(7, "line", 100)(8, "line", 101)(9, "line", 102);
    i0.ɵɵelementEnd();
} }
function AppComponent__svg_svg_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 18);
    i0.ɵɵelement(1, "path", 103);
    i0.ɵɵelementEnd();
} }
function AppComponent_li_32_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li")(1, "a", 93);
    i0.ɵɵlistener("click", function AppComponent_li_32_Template_a_click_1_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeMenu()); });
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(4, "svg", 18);
    i0.ɵɵelement(5, "path", 104);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const i_r6 = ctx.index;
    i0.ɵɵstyleProp("--i", i_r6);
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", item_r5.href, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r5.label);
} }
function AppComponent__svg_svg_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 18);
    i0.ɵɵelement(1, "circle", 94)(2, "line", 95)(3, "line", 96)(4, "line", 97)(5, "line", 98)(6, "line", 99)(7, "line", 100)(8, "line", 101)(9, "line", 102);
    i0.ɵɵelementEnd();
} }
function AppComponent__svg_svg_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 18);
    i0.ɵɵelement(1, "path", 103);
    i0.ɵɵelementEnd();
} }
function AppComponent_article_268_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 105)(1, "div", 106);
    i0.ɵɵelement(2, "div", 107);
    i0.ɵɵelementStart(3, "div", 108)(4, "span", 109);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h3");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p", 110)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "div", 111)(13, "p", 112);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const i_r8 = ctx.index;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵstyleProp("--accent", item_r7.accent);
    i0.ɵɵclassProp("active", i_r8 === ctx_r1.activeExperienceIndex)("past", i_r8 < ctx_r1.activeExperienceIndex);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("background-image", "url(" + item_r7.logo + ")");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("0", i_r8 + 1, "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r7.role);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r7.company);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u2022 ", item_r7.period, "");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r7.detail);
} }
function AppComponent_article_280_span_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const skill_r9 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(skill_r9);
} }
function AppComponent_article_280_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 113)(1, "div", 114)(2, "span", 115);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h3");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div", 116);
    i0.ɵɵtemplate(7, AppComponent_article_280_span_7_Template, 2, 1, "span", 8);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const group_r10 = ctx.$implicit;
    i0.ɵɵstyleProp("--accent", group_r10.accent);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(group_r10.mark);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r10.category);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", group_r10.skills);
} }
function AppComponent_article_292_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 117)(1, "div", 118)(2, "div", 119);
    i0.ɵɵelement(3, "span")(4, "span")(5, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 120);
    i0.ɵɵelement(7, "span")(8, "span")(9, "span");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "div", 121)(11, "h3");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "p");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const project_r11 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵclassMap(project_r11.visual);
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(project_r11.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(project_r11.tagline);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(project_r11.stack);
} }
export class AppComponent {
    isScrolled = false;
    menuOpen = false;
    isDark = false;
    scrollProgress = 0;
    activeExperienceIndex = 0;
    cursorX = -100;
    cursorY = -100;
    revealObserver = null;
    navItems = [
        { id: 'experience', label: 'Experience', href: '#experience' },
        { id: 'skills', label: 'Skills', href: '#skills' },
        { id: 'portfolio', label: 'Portfolio', href: '#portfolio' }
    ];
    experiences = [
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
    skillGroups = [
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
    projects = [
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
            name: 'Energy Console',
            tagline: 'Operational screens for energy accounting workflows and reporting.',
            stack: '.NET / PostgreSQL / REST',
            visual: 'visual-data'
        }
    ];
    ngOnInit() {
        // Restore persisted theme
        const saved = localStorage.getItem('portfolio-theme');
        if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            this.isDark = true;
            document.documentElement.setAttribute('data-theme', 'dark');
        }
        // Set up scroll-reveal observer
        this.revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.revealObserver?.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        // Observe after a tick so DOM is ready
        setTimeout(() => {
            document.querySelectorAll('.reveal').forEach(el => {
                this.revealObserver?.observe(el);
            });
            this.updateExperienceHistory();
        }, 100);
    }
    ngOnDestroy() {
        this.revealObserver?.disconnect();
    }
    onWindowScroll() {
        const scrollTop = window.scrollY;
        this.isScrolled = scrollTop > 0;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        this.updateExperienceHistory(scrollTop);
    }
    onWindowResize() {
        this.updateExperienceHistory();
    }
    onMouseMove(e) {
        this.cursorX = e.clientX;
        this.cursorY = e.clientY;
    }
    toggleTheme() {
        this.isDark = !this.isDark;
        if (this.isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('portfolio-theme', 'dark');
        }
        else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('portfolio-theme', 'light');
        }
    }
    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    }
    closeMenu() {
        this.menuOpen = false;
    }
    updateExperienceHistory(scrollTop = window.scrollY) {
        const section = document.getElementById('experience');
        if (!section || this.experiences.length === 0) {
            return;
        }
        const sectionTop = section.getBoundingClientRect().top + scrollTop;
        const scrollStart = sectionTop - window.innerHeight * 0.6;
        const scrollEnd = sectionTop + section.offsetHeight - window.innerHeight * 0.45;
        const distance = Math.max(scrollEnd - scrollStart, 1);
        const progress = Math.min(Math.max((scrollTop - scrollStart) / distance, 0), 1);
        this.activeExperienceIndex = Math.min(this.experiences.length - 1, Math.floor(progress * this.experiences.length));
    }
    static ɵfac = function AppComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppComponent, selectors: [["app-root"]], hostBindings: function AppComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("scroll", function AppComponent_scroll_HostBindingHandler() { return ctx.onWindowScroll(); }, false, i0.ɵɵresolveWindow)("resize", function AppComponent_resize_HostBindingHandler() { return ctx.onWindowResize(); }, false, i0.ɵɵresolveWindow)("mousemove", function AppComponent_mousemove_HostBindingHandler($event) { return ctx.onMouseMove($event); }, false, i0.ɵɵresolveWindow);
        } }, decls: 315, vars: 26, consts: [[1, "site-shell"], [1, "cursor-dot"], [1, "scroll-progress"], ["aria-label", "Primary navigation", 1, "navbar"], [1, "innerWidth", "nav-container"], ["href", "#home", 1, "brand-name", 3, "click"], [1, "brand-v"], ["role", "list", 1, "nav-menu"], [4, "ngFor", "ngForOf"], [1, "nav-actions"], ["type", "button", 1, "theme-toggle", "flexCenter", 3, "click"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 4, "ngIf"], ["href", "mailto:veerbhadrasingh123@gmail.com", 1, "nav-hire-btn"], ["type", "button", "aria-label", "Toggle navigation", 1, "menu-toggle", 3, "click"], ["aria-hidden", "true", 1, "nav-backdrop", 3, "click"], ["role", "dialog", "aria-label", "Mobile navigation", 1, "nav-drawer"], [1, "drawer-header"], ["aria-label", "Close menu", "type", "button", 1, "drawer-close", "flexCenter", 3, "click"], ["viewBox", "0 0 24 24", "aria-hidden", "true"], ["x1", "18", "y1", "6", "x2", "6", "y2", "18"], ["x1", "6", "y1", "6", "x2", "18", "y2", "18"], ["role", "list", 1, "drawer-menu"], [3, "--i", 4, "ngFor", "ngForOf"], [1, "drawer-footer"], ["href", "mailto:veerbhadrasingh123@gmail.com", 1, "drawer-hire-btn", 3, "click"], [1, "drawer-socials"], ["href", "https://github.com/veerbhadrasolanki", "target", "_blank", "rel", "noreferrer", "aria-label", "GitHub"], ["d", "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"], ["href", "tel:+918081", "aria-label", "Phone"], ["d", "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.58 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"], ["type", "button", 1, "theme-toggle", "flexCenter", "drawer-theme-toggle", 3, "click"], ["id", "home", 1, "hero", "paddings"], ["aria-hidden", "true", 1, "hero-mesh"], [1, "innerWidth", "hero-container"], [1, "hero-left"], [1, "hero-badge", "reveal"], [1, "hero-badge-dot"], [1, "primaryText", "reveal"], [1, "wave-emoji"], [1, "hero-name-gradient"], [1, "secondaryText", "hero-copy", "reveal"], [1, "hero-cta", "reveal"], ["href", "mailto:veerbhadrasingh123@gmail.com", 1, "btn-primary"], ["href", "#portfolio", 1, "btn-secondary"], ["href", "mailto:veerbhadrasingh123@gmail.com", 1, "hero-email", "reveal"], [1, "hero-stats", "reveal"], [1, "hero-stat"], [1, "primaryText"], [1, "secondaryText"], [1, "hero-stat-divider"], [1, "hero-right", "reveal", "reveal-right"], ["aria-label", "Portrait of Veer", 1, "person-stage"], ["aria-hidden", "true", 1, "paint-splash"], ["src", "Veer.png", "alt", "Veer Bhadra Singh Solanki"], [1, "certificate"], ["aria-hidden", "true", 1, "certificate-mark"], ["viewBox", "0 0 64 64"], ["d", "M32 5 38.1 19.6 54 21 41.9 31.3 45.6 47 32 38.8 18.4 47 22.1 31.3 10 21 25.9 19.6 32 5z"], ["aria-hidden", "true", 1, "marquee-wrap"], [1, "marquee-track"], ["id", "experience", 1, "work-section", "paddings"], [1, "innerWidth", "work-container", "flexCenter"], [1, "history-header", "flexCenter", "reveal"], [1, "history-kicker"], [1, "history-summary"], [1, "experience-list"], ["class", "experience-row reveal", 3, "active", "past", "--accent", 4, "ngFor", "ngForOf"], ["id", "skills", 1, "skills-section", "paddings"], [1, "innerWidth", "skills-container"], [1, "section-heading", "skills-heading", "flexCenter", "reveal"], [1, "skills-grid"], ["class", "skill-card reveal", 3, "--accent", 4, "ngFor", "ngForOf"], ["id", "portfolio", 1, "portfolio-section", "paddings"], [1, "innerWidth", "portfolio-container", "flexCenter"], [1, "section-heading", "flexCenter", "reveal"], ["href", "https://github.com/veerbhadrasolanki", "target", "_blank", "rel", "noreferrer", 1, "explore-link"], [1, "showcase-grid", "flexCenter"], ["class", "project-card reveal", 4, "ngFor", "ngForOf"], ["id", "contact", 1, "footer-section", "paddings"], [1, "innerWidth", "footer-container", "reveal"], ["aria-label", "Social links", 1, "footer-links"], ["href", "mailto:veerbhadrasingh123@gmail.com"], ["href", "https://www.linkedin.com/in/veerbhadrasolanki/", "target", "_blank", "rel", "noreferrer"], ["href", "https://github.com/veerbhadrasolanki", "target", "_blank", "rel", "noreferrer"], ["href", "https://twitter.com/VeerBhadra081", "target", "_blank", "rel", "noreferrer"], [1, "footer-credit"], ["aria-label", "Angular", "title", "Angular", 1, "angular-mark"], ["viewBox", "0 0 256 272", "aria-hidden", "true"], ["id", "angularLogoGradient", "x1", "16", "x2", "240", "y1", "136", "y2", "136", "gradientUnits", "userSpaceOnUse"], ["stop-color", "#dd0031"], ["offset", "1", "stop-color", "#c3002f"], ["fill", "url(#angularLogoGradient)", "d", "M128 0 16 40l17.1 148.3L128 272l94.9-83.7L240 40 128 0z"], ["fill", "#fff", "d", "M128 32 57.5 190h26.3l14.2-35.6h59.9l14.2 35.6h26.4L128 32zm20.5 100.5h-41L128 83.3l20.5 49.2z"], [3, "click", "href"], ["cx", "12", "cy", "12", "r", "5"], ["x1", "12", "y1", "1", "x2", "12", "y2", "3"], ["x1", "12", "y1", "21", "x2", "12", "y2", "23"], ["x1", "4.22", "y1", "4.22", "x2", "5.64", "y2", "5.64"], ["x1", "18.36", "y1", "18.36", "x2", "19.78", "y2", "19.78"], ["x1", "1", "y1", "12", "x2", "3", "y2", "12"], ["x1", "21", "y1", "12", "x2", "23", "y2", "12"], ["x1", "4.22", "y1", "19.78", "x2", "5.64", "y2", "18.36"], ["x1", "18.36", "y1", "5.64", "x2", "19.78", "y2", "4.22"], ["d", "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"], ["d", "M5 12h14M12 5l7 7-7 7"], [1, "experience-row", "reveal"], [1, "experience-company-cell"], ["aria-hidden", "true", 1, "company-logo", "flexCenter"], [1, "experience-company"], [1, "experience-count"], [1, "company-sub"], [1, "experience-role"], [1, "experience-detail"], [1, "skill-card", "reveal"], [1, "skill-card-header"], [1, "skill-mark"], [1, "skill-tags"], [1, "project-card", "reveal"], [1, "project-visual"], [1, "window-bar"], [1, "visual-lines"], [1, "project-info"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵelement(1, "div", 1)(2, "div", 2);
            i0.ɵɵelementStart(3, "nav", 3)(4, "div", 4)(5, "a", 5);
            i0.ɵɵlistener("click", function AppComponent_Template_a_click_5_listener() { return ctx.closeMenu(); });
            i0.ɵɵelementStart(6, "span", 6);
            i0.ɵɵtext(7, "Veer Solanki");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "ul", 7);
            i0.ɵɵtemplate(9, AppComponent_li_9_Template, 3, 2, "li", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 9)(11, "button", 10);
            i0.ɵɵlistener("click", function AppComponent_Template_button_click_11_listener() { return ctx.toggleTheme(); });
            i0.ɵɵtemplate(12, AppComponent__svg_svg_12_Template, 10, 0, "svg", 11)(13, AppComponent__svg_svg_13_Template, 2, 0, "svg", 11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "a", 12);
            i0.ɵɵtext(15, "Hire Me");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "button", 13);
            i0.ɵɵlistener("click", function AppComponent_Template_button_click_16_listener() { return ctx.toggleMenu(); });
            i0.ɵɵelement(17, "span")(18, "span")(19, "span");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(20, "div", 14);
            i0.ɵɵlistener("click", function AppComponent_Template_div_click_20_listener() { return ctx.closeMenu(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "div", 15)(22, "div", 16)(23, "a", 5);
            i0.ɵɵlistener("click", function AppComponent_Template_a_click_23_listener() { return ctx.closeMenu(); });
            i0.ɵɵelementStart(24, "span", 6);
            i0.ɵɵtext(25, "V");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(26, "eer ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "button", 17);
            i0.ɵɵlistener("click", function AppComponent_Template_button_click_27_listener() { return ctx.closeMenu(); });
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(28, "svg", 18);
            i0.ɵɵelement(29, "line", 19)(30, "line", 20);
            i0.ɵɵelementEnd()()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(31, "ul", 21);
            i0.ɵɵtemplate(32, AppComponent_li_32_Template, 6, 4, "li", 22);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "div", 23)(34, "a", 24);
            i0.ɵɵlistener("click", function AppComponent_Template_a_click_34_listener() { return ctx.closeMenu(); });
            i0.ɵɵtext(35, " Say Hi \uD83D\uDC4B \u2014 veerbhadrasingh123@gmail.com ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "div", 25)(37, "a", 26);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(38, "svg", 18);
            i0.ɵɵelement(39, "path", 27);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(40, "a", 28);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(41, "svg", 18);
            i0.ɵɵelement(42, "path", 29);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(43, "button", 30);
            i0.ɵɵlistener("click", function AppComponent_Template_button_click_43_listener() { return ctx.toggleTheme(); });
            i0.ɵɵtemplate(44, AppComponent__svg_svg_44_Template, 10, 0, "svg", 11)(45, AppComponent__svg_svg_45_Template, 2, 0, "svg", 11);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(46, "main", 31);
            i0.ɵɵelement(47, "div", 32);
            i0.ɵɵelementStart(48, "div", 33)(49, "div", 34)(50, "div", 35);
            i0.ɵɵelement(51, "span", 36);
            i0.ɵɵtext(52, " Available for new opportunities ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "h1", 37);
            i0.ɵɵtext(54, " Hello ");
            i0.ɵɵelementStart(55, "span", 38);
            i0.ɵɵtext(56, "\uD83D\uDC4B");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(57, ",");
            i0.ɵɵelement(58, "br");
            i0.ɵɵtext(59, "I'm ");
            i0.ɵɵelementStart(60, "span", 39);
            i0.ɵɵtext(61, "Veer Bhadra Singh");
            i0.ɵɵelement(62, "br");
            i0.ɵɵtext(63, " Solanki.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "p", 40);
            i0.ɵɵtext(65, " Full-stack Developer by profession ");
            i0.ɵɵelement(66, "br");
            i0.ɵɵtext(67, " loves to code and build experiences. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "div", 41)(69, "a", 42);
            i0.ɵɵtext(70, "Say Hi \uD83D\uDC4B");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(71, "a", 43);
            i0.ɵɵtext(72, "View My Work");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(73, "a", 44);
            i0.ɵɵtext(74, " veerbhadrasingh123@gmail.com ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "div", 45)(76, "div", 46)(77, "span", 47);
            i0.ɵɵtext(78, "04");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(79, "span", 48);
            i0.ɵɵtext(80, "Years");
            i0.ɵɵelement(81, "br");
            i0.ɵɵtext(82, "Experience");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(83, "div", 49);
            i0.ɵɵelementStart(84, "div", 46)(85, "span", 47);
            i0.ɵɵtext(86, "3");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "span", 48);
            i0.ɵɵtext(88, "Major");
            i0.ɵɵelement(89, "br");
            i0.ɵɵtext(90, "Projects");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(91, "div", 50)(92, "div", 51);
            i0.ɵɵelement(93, "div", 52)(94, "img", 53);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(95, "div", 54)(96, "div", 55);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(97, "svg", 56);
            i0.ɵɵelement(98, "path", 57);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(99, "span");
            i0.ɵɵtext(100, "CERTIFIED");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(101, "span");
            i0.ɵɵtext(102, "FULL STACK");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(103, "div", 58)(104, "div", 59)(105, "span");
            i0.ɵɵtext(106, "C#");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(107, "span");
            i0.ɵɵtext(108, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(109, "span");
            i0.ɵɵtext(110, "Java");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(111, "span");
            i0.ɵɵtext(112, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(113, "span");
            i0.ɵɵtext(114, "JavaScript");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(115, "span");
            i0.ɵɵtext(116, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(117, "span");
            i0.ɵɵtext(118, "PostgreSQL");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(119, "span");
            i0.ɵɵtext(120, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(121, "span");
            i0.ɵɵtext(122, "MySQL");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(123, "span");
            i0.ɵɵtext(124, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(125, "span");
            i0.ɵɵtext(126, ".NET");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(127, "span");
            i0.ɵɵtext(128, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(129, "span");
            i0.ɵɵtext(130, "ASP.NET MVC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(131, "span");
            i0.ɵɵtext(132, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(133, "span");
            i0.ɵɵtext(134, "ASP.NET Web API");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(135, "span");
            i0.ɵɵtext(136, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(137, "span");
            i0.ɵɵtext(138, "Angular");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(139, "span");
            i0.ɵɵtext(140, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(141, "span");
            i0.ɵɵtext(142, "Ajax");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(143, "span");
            i0.ɵɵtext(144, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(145, "span");
            i0.ɵɵtext(146, "Bootstrap");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(147, "span");
            i0.ɵɵtext(148, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(149, "span");
            i0.ɵɵtext(150, "HTML/CSS");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(151, "span");
            i0.ɵɵtext(152, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(153, "span");
            i0.ɵɵtext(154, "Devexpress");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(155, "span");
            i0.ɵɵtext(156, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(157, "span");
            i0.ɵɵtext(158, "GIT");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(159, "span");
            i0.ɵɵtext(160, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(161, "span");
            i0.ɵɵtext(162, "Oracle Agile PLM");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(163, "span");
            i0.ɵɵtext(164, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(165, "span");
            i0.ɵɵtext(166, "RabbitMQ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(167, "span");
            i0.ɵɵtext(168, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(169, "span");
            i0.ɵɵtext(170, "Visual Studio 2022");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(171, "span");
            i0.ɵɵtext(172, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(173, "span");
            i0.ɵɵtext(174, "Postman");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(175, "span");
            i0.ɵɵtext(176, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(177, "span");
            i0.ɵɵtext(178, "Coverity");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(179, "span");
            i0.ɵɵtext(180, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(181, "span");
            i0.ɵɵtext(182, "C#");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(183, "span");
            i0.ɵɵtext(184, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(185, "span");
            i0.ɵɵtext(186, "Java");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(187, "span");
            i0.ɵɵtext(188, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(189, "span");
            i0.ɵɵtext(190, "JavaScript");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(191, "span");
            i0.ɵɵtext(192, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(193, "span");
            i0.ɵɵtext(194, "PostgreSQL");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(195, "span");
            i0.ɵɵtext(196, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(197, "span");
            i0.ɵɵtext(198, "MySQL");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(199, "span");
            i0.ɵɵtext(200, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(201, "span");
            i0.ɵɵtext(202, ".NET");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(203, "span");
            i0.ɵɵtext(204, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(205, "span");
            i0.ɵɵtext(206, "ASP.NET MVC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(207, "span");
            i0.ɵɵtext(208, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(209, "span");
            i0.ɵɵtext(210, "ASP.NET Web API");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(211, "span");
            i0.ɵɵtext(212, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(213, "span");
            i0.ɵɵtext(214, "Angular");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(215, "span");
            i0.ɵɵtext(216, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(217, "span");
            i0.ɵɵtext(218, "Ajax");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(219, "span");
            i0.ɵɵtext(220, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(221, "span");
            i0.ɵɵtext(222, "Bootstrap");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(223, "span");
            i0.ɵɵtext(224, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(225, "span");
            i0.ɵɵtext(226, "HTML/CSS");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(227, "span");
            i0.ɵɵtext(228, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(229, "span");
            i0.ɵɵtext(230, "Devexpress");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(231, "span");
            i0.ɵɵtext(232, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(233, "span");
            i0.ɵɵtext(234, "GIT");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(235, "span");
            i0.ɵɵtext(236, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(237, "span");
            i0.ɵɵtext(238, "Oracle Agile PLM");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(239, "span");
            i0.ɵɵtext(240, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(241, "span");
            i0.ɵɵtext(242, "RabbitMQ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(243, "span");
            i0.ɵɵtext(244, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(245, "span");
            i0.ɵɵtext(246, "Visual Studio 2022");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(247, "span");
            i0.ɵɵtext(248, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(249, "span");
            i0.ɵɵtext(250, "Postman");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(251, "span");
            i0.ɵɵtext(252, "\u00B7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(253, "span");
            i0.ɵɵtext(254, "Coverity");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(255, "span");
            i0.ɵɵtext(256, "\u00B7");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(257, "section", 60)(258, "div", 61)(259, "div", 62)(260, "div")(261, "span", 63);
            i0.ɵɵtext(262, "Career History");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(263, "h2", 47);
            i0.ɵɵtext(264, "My Work Experience");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(265, "p", 64);
            i0.ɵɵtext(266, " From frontend foundations to enterprise application delivery, each role added a sharper layer to the craft. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(267, "div", 65);
            i0.ɵɵtemplate(268, AppComponent_article_268_Template, 15, 13, "article", 66);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(269, "section", 67)(270, "div", 68)(271, "div", 69)(272, "div")(273, "span", 63);
            i0.ɵɵtext(274, "Stack");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(275, "h2", 47);
            i0.ɵɵtext(276, "Technical Skills");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(277, "p");
            i0.ɵɵtext(278, "Languages, frameworks, databases, and tools I use to build reliable application software.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(279, "div", 70);
            i0.ɵɵtemplate(280, AppComponent_article_280_Template, 8, 5, "article", 71);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(281, "section", 72)(282, "div", 73)(283, "div", 74)(284, "div")(285, "h2", 47);
            i0.ɵɵtext(286, "My Latest Works");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(287, "p");
            i0.ɵɵtext(288, "Perfect solution for digital experience");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(289, "a", 75);
            i0.ɵɵtext(290, " Explore More Works ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(291, "div", 76);
            i0.ɵɵtemplate(292, AppComponent_article_292_Template, 17, 5, "article", 77);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(293, "footer", 78)(294, "div", 79)(295, "nav", 80)(296, "a", 81);
            i0.ɵɵtext(297, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(298, "a", 82);
            i0.ɵɵtext(299, "LinkedIn");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(300, "a", 83);
            i0.ɵɵtext(301, "GitHub");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(302, "a", 84);
            i0.ɵɵtext(303, "Twitter");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(304, "p", 85);
            i0.ɵɵtext(305, " Made with \u2764\uFE0F and ");
            i0.ɵɵelementStart(306, "span", 86);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(307, "svg", 87)(308, "defs")(309, "linearGradient", 88);
            i0.ɵɵelement(310, "stop", 89)(311, "stop", 90);
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(312, "path", 91)(313, "path", 92);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelement(314, "router-outlet");
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵstyleProp("left", ctx.cursorX, "px")("top", ctx.cursorY, "px");
            i0.ɵɵadvance();
            i0.ɵɵstyleProp("width", ctx.scrollProgress, "%");
            i0.ɵɵadvance();
            i0.ɵɵclassProp("scrolled", ctx.isScrolled);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngForOf", ctx.navItems);
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-label", ctx.isDark ? "Switch to light mode" : "Switch to dark mode");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isDark);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isDark);
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("open", ctx.menuOpen);
            i0.ɵɵattribute("aria-expanded", ctx.menuOpen);
            i0.ɵɵadvance(4);
            i0.ɵɵclassProp("visible", ctx.menuOpen);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("open", ctx.menuOpen);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngForOf", ctx.navItems);
            i0.ɵɵadvance(11);
            i0.ɵɵattribute("aria-label", ctx.isDark ? "Switch to light mode" : "Switch to dark mode");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isDark);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isDark);
            i0.ɵɵadvance(223);
            i0.ɵɵproperty("ngForOf", ctx.experiences);
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("ngForOf", ctx.skillGroups);
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("ngForOf", ctx.projects);
        } }, dependencies: [NgFor, NgIf, RouterOutlet], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n\n\n\n\n.site-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  overflow-x: clip;\n  background: var(--color-bg);\n  color: var(--color-ink);\n  transition: background var(--transition-slow), color var(--transition-slow);\n}\n\n\n\n\n\n.innerWidth[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 1280px;\n  margin: 0 auto;\n}\n\n.paddings[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n\n  @media (min-width: 640px) {\n    padding: 2rem 4rem;\n  }\n}\n\n.flexCenter[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n\n\n\n\n.primaryText[_ngcontent-%COMP%] {\n  display: block;\n  font-family: var(--font-heading);\n  font-size: 3rem;\n  font-weight: 800;\n  line-height: 1.12;\n  letter-spacing: -0.02em;\n\n  @media (min-width: 1024px) {\n    font-size: 3.75rem;\n  }\n\n  @media (max-width: 640px) {\n    font-size: 2.4rem;\n  }\n}\n\n.secondaryText[_ngcontent-%COMP%] {\n  display: block;\n  font-family: var(--font-body);\n  font-size: 1.1rem;\n  font-weight: 500;\n  line-height: 1.8;\n  color: var(--color-muted);\n  letter-spacing: 0;\n\n  @media (max-width: 640px) {\n    font-size: 1rem;\n    line-height: 1.65;\n  }\n}\n\n\n\n\n\n.cursor-dot[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 9999;\n  pointer-events: none;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--color-teal);\n  transform: translate(-50%, -50%);\n  transition: left 0.04s linear, top 0.04s linear, transform 0.2s ease, background 0.2s ease;\n  mix-blend-mode: multiply;\n\n  [data-theme=\"dark\"] & {\n    mix-blend-mode: screen;\n  }\n\n  @media (max-width: 768px) {\n    display: none;\n  }\n}\n\n\n\n\n\n.scroll-progress[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 200;\n  height: 3px;\n  background: linear-gradient(90deg, var(--color-teal), var(--color-orange));\n  border-radius: 0 2px 2px 0;\n  transition: width 0.1s linear;\n  transform-origin: left;\n}\n\n\n\n\n\n.navbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  background: var(--nav-bg);\n  backdrop-filter: blur(16px) saturate(1.6);\n  -webkit-backdrop-filter: blur(16px) saturate(1.6);\n  border-bottom: 1px solid transparent;\n  transition: border-color 0.25s ease, box-shadow 0.25s ease,\n    background var(--transition-slow);\n\n  &.scrolled {\n    border-color: var(--nav-border);\n    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);\n  }\n}\n\n.nav-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.85rem 1.5rem;\n\n  @media (min-width: 640px) {\n    padding: 0.85rem 4rem;\n  }\n}\n\n\n\n.brand-name[_ngcontent-%COMP%] {\n  font-family: var(--font-heading);\n  font-size: 1.6rem;\n  font-weight: 900;\n  text-decoration: none;\n  letter-spacing: -0.03em;\n  color: var(--color-ink);\n  flex-shrink: 0;\n  transition: opacity 0.2s ease;\n\n  &:hover {\n    opacity: .75;\n  }\n}\n\n.brand-v[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--color-teal), var(--color-orange));\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n\n\n.nav-menu[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.2rem;\n  list-style: none;\n  padding: 0.35rem 0.5rem;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--color-ink) 5%, transparent);\n  border: 1px solid var(--color-border);\n\n  a {\n    display: block;\n    padding: 0.42rem 1rem;\n    border-radius: 999px;\n    color: var(--color-muted);\n    font-family: var(--font-heading);\n    font-size: 0.84rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    text-decoration: none;\n    transition: color 0.2s ease, background 0.2s ease;\n\n    &:hover {\n      color: var(--color-ink);\n      background: color-mix(in srgb, var(--color-ink) 8%, transparent);\n    }\n  }\n\n  @media (max-width: 768px) {\n    display: none;\n  }\n}\n\n\n\n.nav-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  flex-shrink: 0;\n\n  @media (max-width: 768px) {\n    display: none;\n  }\n}\n\n.nav-hire-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.52rem 1.3rem;\n  border-radius: 999px;\n  background: linear-gradient(135deg, var(--color-teal),\n      color-mix(in srgb, var(--color-teal) 65%, var(--color-orange)));\n  color: #fff;\n  font-family: var(--font-heading);\n  font-size: 0.86rem;\n  font-weight: 700;\n  text-decoration: none;\n  box-shadow: 0 4px 16px var(--color-teal-glow);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;\n\n  &:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 8px 24px var(--color-teal-glow);\n    filter: brightness(1.08);\n  }\n}\n\n\n\n.theme-toggle[_ngcontent-%COMP%] {\n  width: 2.4rem;\n  height: 2.4rem;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-surface);\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background var(--transition-slow);\n\n  &:hover {\n    transform: scale(1.1) rotate(18deg);\n    box-shadow: var(--shadow-glow-teal);\n  }\n\n  svg {\n    width: 1.1rem;\n    height: 1.1rem;\n    stroke: var(--color-teal);\n    fill: none;\n    stroke-width: 2;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n    transition: stroke var(--transition-slow);\n  }\n}\n\n\n\n.menu-toggle[_ngcontent-%COMP%] {\n  display: none;\n  width: 2.75rem;\n  height: 2.75rem;\n  border: 1px solid var(--color-border);\n  border-radius: 12px;\n  background: var(--color-surface);\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  flex-shrink: 0;\n  transition: background 0.2s ease, transform 0.2s ease;\n\n  &:hover {\n    transform: scale(1.06);\n  }\n\n  span {\n    display: block;\n    width: 1.1rem;\n    height: 2px;\n    border-radius: 2px;\n    background: var(--color-ink);\n    transform-origin: center;\n    transition: transform 0.3s cubic-bezier(.4, 0, .2, 1), opacity 0.25s ease, width 0.3s ease;\n  }\n\n  &.open span:nth-child(1) {\n    transform: translateY(7px) rotate(45deg);\n  }\n\n  &.open span:nth-child(2) {\n    opacity: 0;\n    width: 0;\n  }\n\n  &.open span:nth-child(3) {\n    transform: translateY(-7px) rotate(-45deg);\n  }\n\n  @media (max-width: 768px) {\n    display: flex;\n  }\n}\n\n\n\n\n\n\n\n\n.nav-backdrop[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  inset: 0;\n  z-index: 149;\n  background: rgba(8, 15, 24, 0.55);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.35s ease;\n\n  &.visible {\n    opacity: 1;\n    pointer-events: auto;\n  }\n\n  @media (max-width: 768px) {\n    display: block;\n  }\n}\n\n\n\n.nav-drawer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 150;\n  width: min(22rem, 100vw);\n  flex-direction: column;\n  background: var(--color-surface);\n  border-left: 1px solid var(--color-border);\n  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.2);\n  transform: translateX(105%);\n  transition: transform 0.4s cubic-bezier(.4, 0, .2, 1),\n    background var(--transition-slow);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n\n  \n\n  display: none;\n\n  @media (max-width: 768px) {\n    display: flex;\n  }\n\n  &.open {\n    transform: translateX(0);\n  }\n}\n\n\n\n.drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1.25rem 1.5rem;\n  border-bottom: 1px solid var(--color-border);\n  flex-shrink: 0;\n}\n\n.drawer-close[_ngcontent-%COMP%] {\n  width: 2.5rem;\n  height: 2.5rem;\n  border: 1px solid var(--color-border);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--color-ink) 5%, transparent);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s ease, transform 0.2s ease;\n\n  &:hover {\n    background: color-mix(in srgb, var(--color-orange) 10%, transparent);\n    transform: rotate(90deg);\n  }\n\n  svg {\n    width: 1.1rem;\n    height: 1.1rem;\n    stroke: var(--color-ink);\n    fill: none;\n    stroke-width: 2.5;\n    stroke-linecap: round;\n  }\n}\n\n\n\n.drawer-menu[_ngcontent-%COMP%] {\n  flex: 1;\n  list-style: none;\n  padding: 1.5rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n\n  li {\n    opacity: 0;\n    transform: translateX(20px);\n    transition: opacity 0.35s ease, transform 0.35s ease;\n    transition-delay: calc(var(--i, 0) * 0.06s + 0.1s);\n\n    .nav-drawer.open & {\n      opacity: 1;\n      transform: translateX(0);\n    }\n  }\n\n  a {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0.95rem 1.1rem;\n    border-radius: 12px;\n    color: var(--color-ink);\n    font-family: var(--font-heading);\n    font-size: 1.05rem;\n    font-weight: 700;\n    text-decoration: none;\n    text-transform: uppercase;\n    letter-spacing: 0.04em;\n    transition: background 0.2s ease, color 0.2s ease, padding-left 0.2s ease;\n\n    svg {\n      width: 1rem;\n      height: 1rem;\n      stroke: var(--color-muted);\n      fill: none;\n      stroke-width: 2;\n      stroke-linecap: round;\n      stroke-linejoin: round;\n      flex-shrink: 0;\n      transition: stroke 0.2s ease, transform 0.2s ease;\n    }\n\n    &:hover {\n      background: color-mix(in srgb, var(--color-teal) 8%, transparent);\n      color: var(--color-teal);\n      padding-left: 1.4rem;\n\n      svg {\n        stroke: var(--color-teal);\n        transform: translateX(4px);\n      }\n    }\n  }\n}\n\n\n\n.drawer-footer[_ngcontent-%COMP%] {\n  padding: 1.25rem 1.5rem 2.5rem;\n  border-top: 1px solid var(--color-border);\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n  flex-shrink: 0;\n}\n\n.drawer-hire-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.9rem 1.25rem;\n  border-radius: 14px;\n  background: linear-gradient(135deg, var(--color-teal),\n      color-mix(in srgb, var(--color-teal) 60%, var(--color-orange)));\n  color: #fff;\n  font-family: var(--font-heading);\n  font-size: 0.88rem;\n  font-weight: 700;\n  text-align: center;\n  text-decoration: none;\n  box-shadow: 0 6px 20px var(--color-teal-glow);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;\n\n  &:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 10px 28px var(--color-teal-glow);\n    filter: brightness(1.08);\n  }\n}\n\n\n\n.drawer-socials[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n\n  >a,\n  .drawer-theme-toggle {\n    width: 2.75rem;\n    height: 2.75rem;\n    border-radius: 12px;\n    border: 1px solid var(--color-border);\n    background: color-mix(in srgb, var(--color-ink) 4%, transparent);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    text-decoration: none;\n    cursor: pointer;\n    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;\n\n    svg {\n      width: 1.1rem;\n      height: 1.1rem;\n      stroke: var(--color-muted);\n      fill: none;\n      stroke-width: 2;\n      stroke-linecap: round;\n      stroke-linejoin: round;\n      transition: stroke 0.2s ease;\n    }\n\n    &:hover {\n      background: color-mix(in srgb, var(--color-teal) 10%, transparent);\n      border-color: var(--color-teal);\n      transform: translateY(-2px);\n\n      svg {\n        stroke: var(--color-teal);\n      }\n    }\n  }\n\n  \n\n  .drawer-theme-toggle {\n    border-radius: 12px;\n    box-shadow: none;\n\n    &:hover {\n      transform: translateY(-2px);\n      box-shadow: none;\n    }\n  }\n}\n\n\n\n\n\n\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  padding-top: 2.5rem;\n  padding-bottom: 2rem;\n  background: var(--gradient-hero);\n  transition: background var(--transition-slow);\n}\n\n\n\n.hero-mesh[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: -30%;\n  z-index: 0;\n  border-radius: 50%;\n  background: var(--gradient-mesh);\n  animation: meshSpin 20s linear infinite;\n  opacity: .45;\n  pointer-events: none;\n}\n\n\n\n.hero-container[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  align-items: center;\n  gap: 3rem;\n  padding-top: 1rem;\n  padding-bottom: 3rem;\n\n  @media (max-width: 960px) {\n    grid-template-columns: 1fr;\n    text-align: center;\n    gap: 2.5rem;\n    padding-bottom: 1.5rem;\n  }\n}\n\n\n\n.hero-left[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.75rem;\n  z-index: 3;\n\n  @media (max-width: 960px) {\n    align-items: center;\n  }\n}\n\n\n\n.hero-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.55rem;\n  padding: 0.4rem 1rem 0.4rem 0.75rem;\n  border-radius: 999px;\n  border: 1px solid color-mix(in srgb, var(--color-teal) 30%, transparent);\n  background: color-mix(in srgb, var(--color-teal) 8%, transparent);\n  color: var(--color-teal);\n  font-size: 0.82rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  width: fit-content;\n}\n\n.hero-badge-dot[_ngcontent-%COMP%] {\n  display: block;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--color-teal);\n  box-shadow: 0 0 0 0 var(--color-teal-glow);\n  animation: pulse 2s ease-in-out infinite;\n}\n\n\n\n.hero-name-gradient[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--color-teal) 30%, var(--color-orange));\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n\n\n.wave-emoji[_ngcontent-%COMP%] {\n  display: inline-block;\n  transform-origin: 70% 70%;\n  animation: _ngcontent-%COMP%_waveHand 2.2s infinite;\n}\n\n@keyframes _ngcontent-%COMP%_waveHand {\n  0% { transform: rotate( 0.0deg) }\n  10% { transform: rotate(14.0deg) }\n  20% { transform: rotate(-8.0deg) }\n  30% { transform: rotate(14.0deg) }\n  40% { transform: rotate(-4.0deg) }\n  50% { transform: rotate(10.0deg) }\n  60% { transform: rotate( 0.0deg) }\n  100% { transform: rotate( 0.0deg) }\n}\n\n\n\n.hero-copy[_ngcontent-%COMP%] {\n  max-width: 28rem;\n  color: var(--color-muted);\n  line-height: 1.85;\n}\n\n\n\n.hero-cta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n\n  @media (max-width: 960px) {\n    justify-content: center;\n  }\n}\n\n.btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.78rem 1.65rem;\n  border-radius: 999px;\n  background: var(--color-teal);\n  color: #fff;\n  font-family: var(--font-heading);\n  font-weight: 700;\n  font-size: 0.95rem;\n  text-decoration: none;\n  box-shadow: 0 8px 24px var(--color-teal-glow);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;\n\n  &:hover {\n    background: color-mix(in srgb, var(--color-teal) 85%, #000);\n    transform: translateY(-3px);\n    box-shadow: 0 14px 32px var(--color-teal-glow);\n  }\n}\n\n.btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.78rem 1.65rem;\n  border-radius: 999px;\n  border: 1.5px solid var(--color-border);\n  background: transparent;\n  color: var(--color-ink);\n  font-family: var(--font-heading);\n  font-weight: 700;\n  font-size: 0.95rem;\n  text-decoration: none;\n  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background 0.2s ease;\n\n  &:hover {\n    border-color: var(--color-teal);\n    color: var(--color-teal);\n    background: color-mix(in srgb, var(--color-teal) 6%, transparent);\n    transform: translateY(-3px);\n  }\n}\n\n\n\n.hero-email[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: var(--color-orange);\n  font-family: var(--font-body);\n  font-weight: 700;\n  font-size: 0.92rem;\n  text-decoration: none;\n  letter-spacing: -0.01em;\n  transition: color 0.2s ease, text-shadow 0.2s ease;\n\n  &:hover {\n    text-shadow: 0 0 20px var(--color-orange-glow);\n  }\n}\n\n\n\n.hero-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.5rem;\n  flex-wrap: wrap;\n  padding-top: 0.5rem;\n\n  @media (max-width: 960px) {\n    justify-content: center;\n  }\n}\n\n.hero-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n\n  .primaryText {\n    font-size: 2rem;\n    line-height: 1;\n    background: linear-gradient(135deg, var(--color-teal), var(--color-orange));\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;\n\n    @media (max-width: 640px) {\n      font-size: 1.65rem;\n    }\n  }\n\n  .secondaryText {\n    font-size: 0.8rem;\n    line-height: 1.4;\n  }\n}\n\n.hero-stat-divider[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 2.5rem;\n  background: var(--color-border);\n  border-radius: 1px;\n  flex-shrink: 0;\n}\n\n\n\n.hero-right[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n  z-index: 3;\n  min-height: 30rem;\n\n  @media (max-width: 960px) {\n    min-height: 26rem;\n    align-items: center;\n  }\n}\n\n\n\n.person-stage[_ngcontent-%COMP%] {\n  position: relative;\n  width: min(26rem, 100%);\n  height: 34rem;\n  margin-top: 2.5rem;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n\n  img {\n    position: relative;\n    z-index: 2;\n    width: 100%;\n    object-fit: contain;\n    filter: drop-shadow(0 28px 28px rgba(0, 0, 0, 0.22));\n    animation: floatY 5s ease-in-out infinite;\n  }\n\n  @media (max-width: 960px) {\n    width: min(22rem, 88vw);\n    height: 28rem;\n\n    img {\n      max-height: 27rem;\n    }\n  }\n}\n\n\n\n.paint-splash[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  z-index: 1;\n  width: 22rem;\n  height: 22rem;\n  transform: translate(-50%, -45%);\n  background: linear-gradient(135deg, var(--color-teal), #3fb8b5);\n  animation: blobMorph 8s ease-in-out infinite;\n  opacity: .88;\n\n  [data-theme=\"dark\"] & {\n    opacity: .5;\n  }\n\n  @media (max-width: 960px) {\n    width: 18rem;\n    height: 18rem;\n  }\n}\n\n\n\n.certificate[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 1.5rem;\n  right: 0.5rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.2rem;\n  padding: 0.9rem 1.1rem;\n  border-radius: 16px;\n  background: var(--color-surface);\n  border: 1px solid var(--color-border);\n  box-shadow: var(--shadow-card);\n  text-align: center;\n  font-family: var(--font-heading);\n  font-size: 0.72rem;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  z-index: 10;\n  backdrop-filter: blur(10px);\n  transition: background var(--transition-slow), box-shadow 0.2s ease;\n\n  &:hover {\n    box-shadow: var(--shadow-glow-teal);\n  }\n\n  span:last-child {\n    color: var(--color-muted);\n    font-size: 0.68rem;\n  }\n\n  @media (max-width: 960px) {\n    bottom: 0;\n    right: 0;\n  }\n}\n\n.certificate-mark[_ngcontent-%COMP%] {\n  width: 2.6rem;\n  height: 2.6rem;\n  margin-bottom: 0.25rem;\n  color: var(--color-orange);\n  animation: floatY 4s ease-in-out infinite;\n  animation-delay: 1s;\n\n  svg {\n    width: 100%;\n    fill: currentColor;\n  }\n}\n\n\n\n.marquee-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 5;\n  margin-top: 3rem;\n  overflow: hidden;\n  padding: 1rem 0;\n  border-top: 1px solid var(--color-border);\n  background: var(--color-surface);\n  opacity: .9;\n}\n\n.marquee-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2.5rem;\n  width: max-content;\n  animation: marqueeScroll 22s linear infinite;\n  font-family: var(--font-heading);\n  font-size: 0.9rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--color-muted);\n\n  span {\n    white-space: nowrap;\n    flex-shrink: 0;\n    transition: color 0.2s ease;\n\n    &:hover {\n      color: var(--color-teal);\n    }\n  }\n}\n\n\n\n\n\n.portfolio-section[_ngcontent-%COMP%], \n.skills-section[_ngcontent-%COMP%], \n.footer-section[_ngcontent-%COMP%] {\n  background: var(--color-surface);\n  transition: background var(--transition-slow);\n}\n\n\n\n\n\n.portfolio-container[_ngcontent-%COMP%] {\n  flex-direction: column;\n  gap: 2.5rem;\n}\n\n.work-section[_ngcontent-%COMP%] {\n  min-height: 175vh;\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--color-teal) 5%, transparent), transparent 28%),\n    var(--color-bg);\n  transition: background var(--transition-slow);\n}\n\n.work-container[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 5.25rem;\n  min-height: calc(100vh - 6rem);\n  flex-direction: column;\n  align-items: stretch;\n  justify-content: center;\n  gap: 2rem;\n  padding-block: 2rem;\n}\n\n.history-header[_ngcontent-%COMP%] {\n  width: 100%;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 2rem;\n}\n\n.history-kicker[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 0.45rem;\n  color: var(--color-orange);\n  font-family: var(--font-heading);\n  font-size: 0.88rem;\n  font-weight: 800;\n  letter-spacing: 0;\n  text-transform: uppercase;\n}\n\n.history-summary[_ngcontent-%COMP%] {\n  max-width: 29rem;\n  color: var(--color-muted);\n  font-size: 1rem;\n  line-height: 1.75;\n}\n\n.experience-list[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.experience-row[_ngcontent-%COMP%] {\n  --accent: var(--color-teal);\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(18rem, 1.15fr);\n  align-items: center;\n  gap: clamp(1.25rem, 3vw, 3rem);\n  overflow: hidden;\n  padding: 1.35rem;\n  border: 1px solid var(--color-border);\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--color-surface) 92%, transparent);\n  box-shadow: 0 10px 28px rgba(13, 47, 63, 0.06);\n  opacity: 0.58;\n  transform: scale(0.985);\n  transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.25s ease,\n    box-shadow 0.25s ease, background var(--transition-slow);\n\n  &::before {\n    content: '';\n    position: absolute;\n    inset: 0 auto 0 0;\n    width: 4px;\n    background: var(--accent);\n    opacity: 0.2;\n    transition: opacity 0.25s ease;\n  }\n\n  &.past {\n    opacity: 0.76;\n  }\n\n  &.active {\n    border-color: color-mix(in srgb, var(--accent) 52%, var(--color-border));\n    box-shadow: 0 18px 46px color-mix(in srgb, var(--accent) 15%, transparent);\n    opacity: 1;\n    transform: scale(1);\n\n    &::before {\n      opacity: 1;\n    }\n  }\n\n  &:hover {\n    border-color: color-mix(in srgb, var(--accent) 42%, var(--color-border));\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n\n.experience-company-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.15rem;\n  min-width: 0;\n}\n\n.company-logo[_ngcontent-%COMP%] {\n  width: 3.6rem;\n  height: 3.6rem;\n  flex: 0 0 3.6rem;\n  border-radius: 12px;\n  background-color: color-mix(in srgb, var(--color-bg) 70%, var(--color-surface));\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-border) 80%, transparent);\n  transition: transform 0.25s ease;\n\n  .experience-row.active &,\n  .experience-row:hover & {\n    transform: scale(1.05);\n  }\n}\n\n.experience-company[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n\n.experience-count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  margin-bottom: 0.25rem;\n  color: var(--accent);\n  font-family: var(--font-heading);\n  font-size: 0.85rem;\n  font-weight: 800;\n  line-height: 1;\n}\n\n.experience-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-bottom: 0.2rem;\n  color: var(--color-ink);\n  font-family: var(--font-heading);\n  font-size: clamp(1.08rem, 1.8vw, 1.35rem);\n  font-weight: 800;\n  line-height: 1.25;\n}\n\n.company-sub[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-family: var(--font-heading);\n  font-size: 0.92rem;\n  font-weight: 500;\n  line-height: 1.45;\n\n  strong {\n    color: var(--color-ink);\n    font-weight: 750;\n  }\n}\n\n.experience-role[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n\n.experience-detail[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 1rem;\n  line-height: 1.65;\n}\n\n@media (max-width: 900px) {\n  .work-section[_ngcontent-%COMP%] {\n    min-height: auto;\n  }\n\n  .work-container[_ngcontent-%COMP%] {\n    position: relative;\n    top: auto;\n    min-height: auto;\n    padding-block: 0;\n  }\n\n  .history-header[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n}\n\n@media (max-width: 700px) {\n  .history-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n    gap: 1rem;\n    text-align: center;\n  }\n\n  .history-header[_ngcontent-%COMP%], \n   .history-summary[_ngcontent-%COMP%] {\n    justify-content: center;\n    margin-inline: auto;\n  }\n\n  .experience-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    padding: 1.15rem;\n    border-radius: 14px;\n    opacity: 1;\n    transform: none;\n  }\n\n  .experience-company-cell[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n\n  .experience-detail[_ngcontent-%COMP%] {\n    line-height: 1.6;\n  }\n}\n\n\n\n\n\n.skills-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n\n.skills-heading[_ngcontent-%COMP%] {\n  p {\n    max-width: 32rem;\n    color: var(--color-muted);\n    line-height: 1.75;\n  }\n}\n\n.skills-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 1rem;\n\n  @media (max-width: 1100px) {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n  @media (max-width: 760px) {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  @media (max-width: 520px) {\n    grid-template-columns: 1fr;\n  }\n}\n\n.skill-card[_ngcontent-%COMP%] {\n  --accent: var(--color-teal);\n  display: flex;\n  min-height: 15rem;\n  flex-direction: column;\n  gap: 1.25rem;\n  padding: 1.2rem;\n  border: 1px solid var(--color-border);\n  border-radius: 16px;\n  background: var(--color-bg);\n  box-shadow: 0 10px 28px rgba(13, 47, 63, 0.05);\n  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease,\n    background var(--transition-slow);\n\n  &:hover {\n    transform: translateY(-5px);\n    border-color: color-mix(in srgb, var(--accent) 45%, var(--color-border));\n    box-shadow: 0 16px 38px color-mix(in srgb, var(--accent) 13%, transparent);\n  }\n}\n\n.skill-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n\n  h3 {\n    color: var(--color-ink);\n    font-family: var(--font-heading);\n    font-size: 1.15rem;\n    font-weight: 800;\n    line-height: 1.2;\n  }\n}\n\n.skill-mark[_ngcontent-%COMP%] {\n  display: grid;\n  width: 2.35rem;\n  height: 2.35rem;\n  flex: 0 0 2.35rem;\n  place-items: center;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--accent) 14%, transparent);\n  color: var(--accent);\n  font-family: var(--font-heading);\n  font-size: 0.8rem;\n  font-weight: 900;\n}\n\n.skill-tags[_ngcontent-%COMP%] {\n  display: flex;\n  align-content: flex-start;\n  gap: 0.6rem;\n  flex: 1;\n  flex-wrap: wrap;\n\n  span {\n    display: inline-flex;\n    align-items: center;\n    min-height: 2rem;\n    padding: 0.35rem 0.7rem;\n    border: 1px solid color-mix(in srgb, var(--accent) 24%, var(--color-border));\n    border-radius: 999px;\n    background: color-mix(in srgb, var(--accent) 7%, transparent);\n    color: var(--color-ink);\n    font-size: 0.88rem;\n    font-weight: 650;\n    line-height: 1.2;\n  }\n}\n\n\n\n\n\n.section-heading[_ngcontent-%COMP%] {\n  width: 100%;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 2rem;\n  flex-wrap: wrap;\n\n  p {\n    margin-top: 0.6rem;\n    color: var(--color-muted);\n  }\n\n  @media (max-width: 640px) {\n    justify-content: center;\n    text-align: center;\n  }\n}\n\n.explore-link[_ngcontent-%COMP%] {\n  color: var(--color-orange);\n  font-family: var(--font-heading);\n  font-size: 1.1rem;\n  font-weight: 700;\n  text-decoration: none;\n  position: relative;\n  padding-bottom: 2px;\n\n  &::after {\n    content: '';\n    position: absolute;\n    bottom: 0;\n    left: 0;\n    width: 100%;\n    height: 2px;\n    border-radius: 2px;\n    background: var(--color-orange);\n    transform: scaleX(0);\n    transform-origin: right;\n    transition: transform 0.25s ease;\n  }\n\n  &:hover::after {\n    transform: scaleX(1);\n    transform-origin: left;\n  }\n}\n\n.showcase-grid[_ngcontent-%COMP%] {\n  width: 100%;\n  gap: 1.75rem;\n  flex-wrap: wrap;\n  justify-content: space-around;\n\n  \n\n  .reveal:nth-child(1) {\n    transition-delay: 0s;\n  }\n\n  .reveal:nth-child(2) {\n    transition-delay: 0.12s;\n  }\n\n  .reveal:nth-child(3) {\n    transition-delay: 0.24s;\n  }\n}\n\n.project-card[_ngcontent-%COMP%] {\n  width: min(25rem, 100%);\n  overflow: hidden;\n  border-radius: var(--radius-card);\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  box-shadow: var(--shadow-card);\n  transition: transform 0.3s cubic-bezier(.4, 0, .2, 1), box-shadow 0.3s ease,\n    border-color 0.3s ease;\n\n  &:hover {\n    transform: translateY(-8px) scale(1.01);\n    box-shadow: var(--shadow-card-hover);\n    border-color: var(--color-teal);\n  }\n}\n\n.project-visual[_ngcontent-%COMP%] {\n  position: relative;\n  height: 13rem;\n  padding: 1.1rem;\n  color: #fff;\n  background: var(--color-teal);\n  overflow: hidden;\n\n  &::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(to top, rgba(0, 0, 0, .35), transparent 60%);\n    opacity: 0;\n    transition: opacity 0.3s ease;\n  }\n\n  .project-card:hover &::after {\n    opacity: 1;\n  }\n\n  &.visual-code {\n    background: linear-gradient(135deg, #0d2f3f, #286f6c);\n  }\n\n  &.visual-chat {\n    background: linear-gradient(135deg, #f2704e, #eec048);\n  }\n\n  &.visual-data {\n    background: linear-gradient(135deg, #286f6c, #eec048);\n  }\n}\n\n.window-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.45rem;\n  margin-bottom: 1.4rem;\n  position: relative;\n  z-index: 2;\n\n  span {\n    width: 0.65rem;\n    height: 0.65rem;\n    border-radius: 50%;\n    background: rgba(255, 255, 255, .7);\n  }\n}\n\n.visual-lines[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.72rem;\n  position: relative;\n  z-index: 2;\n\n  span {\n    display: block;\n    height: 1.1rem;\n    border-radius: 8px;\n    background: rgba(255, 255, 255, .65);\n    transition: width 0.4s ease;\n  }\n\n  span:nth-child(1) {\n    width: 76%;\n  }\n\n  span:nth-child(2) {\n    width: 54%;\n  }\n\n  span:nth-child(3) {\n    width: 88%;\n  }\n\n  .project-card:hover & {\n    span:nth-child(1) {\n      width: 90%;\n    }\n\n    span:nth-child(2) {\n      width: 72%;\n    }\n\n    span:nth-child(3) {\n      width: 60%;\n    }\n  }\n}\n\n.project-info[_ngcontent-%COMP%] {\n  padding: 1.4rem;\n\n  h3 {\n    font-family: var(--font-heading);\n    margin-bottom: 0.5rem;\n    font-size: 1.25rem;\n    font-weight: 700;\n    transition: color 0.2s ease;\n  }\n\n  .project-card:hover & h3 {\n    color: var(--color-teal);\n  }\n\n  p {\n    min-height: 3rem;\n    color: var(--color-muted);\n    line-height: 1.55;\n  }\n\n  span {\n    display: inline-block;\n    margin-top: 1rem;\n    padding: 0.3rem 0.85rem;\n    border-radius: 999px;\n    background: color-mix(in srgb, var(--color-teal) 12%, transparent);\n    color: var(--color-teal);\n    font-family: var(--font-heading);\n    font-size: 0.82rem;\n    font-weight: 700;\n    letter-spacing: 0.02em;\n  }\n}\n\n\n\n\n\n.footer-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n  padding-block: 1.25rem;\n  text-align: center;\n\n  p {\n    color: var(--color-muted);\n    font-size: 0.95rem;\n    font-weight: 600;\n  }\n}\n\n.footer-credit[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.35rem;\n  flex-wrap: wrap;\n}\n\n.angular-mark[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 1.45rem;\n  height: 1.55rem;\n\n  svg {\n    width: 100%;\n    height: 100%;\n    fill: currentColor;\n  }\n}\n\n.footer-links[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1.25rem;\n  flex-wrap: wrap;\n\n  a {\n    color: var(--color-ink);\n    font-family: var(--font-heading);\n    font-size: 1rem;\n    font-weight: 750;\n    text-decoration: none;\n    transition: color 0.2s ease, transform 0.2s ease;\n\n    &:hover {\n      color: var(--color-orange);\n      transform: translateY(-2px);\n    }\n  }\n\n  @media (max-width: 640px) {\n    gap: 0.9rem 1.15rem;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppComponent, [{
        type: Component,
        args: [{ selector: 'app-root', imports: [NgFor, NgIf, RouterOutlet], template: "<div class=\"site-shell\">\n\n  <!-- Custom cursor -->\n  <div class=\"cursor-dot\" [style.left.px]=\"cursorX\" [style.top.px]=\"cursorY\"></div>\n\n  <!-- Scroll progress bar -->\n  <div class=\"scroll-progress\" [style.width.%]=\"scrollProgress\"></div>\n\n  <!-- \u2500\u2500 Navbar \u2500\u2500 -->\n  <nav class=\"navbar\" [class.scrolled]=\"isScrolled\" aria-label=\"Primary navigation\">\n    <div class=\"innerWidth nav-container\">\n\n      <!-- Brand -->\n      <a class=\"brand-name\" href=\"#home\" (click)=\"closeMenu()\">\n        <span class=\"brand-v\">Veer Solanki</span>\n      </a>\n\n      <!-- Desktop: centered pill nav -->\n      <ul class=\"nav-menu\" role=\"list\">\n        <li *ngFor=\"let item of navItems\">\n          <a [href]=\"item.href\" (click)=\"closeMenu()\">{{ item.label }}</a>\n        </li>\n      </ul>\n\n      <!-- Desktop right actions -->\n      <div class=\"nav-actions\">\n        <button class=\"theme-toggle flexCenter\" (click)=\"toggleTheme()\"\n          [attr.aria-label]=\"isDark ? 'Switch to light mode' : 'Switch to dark mode'\" type=\"button\">\n          <svg *ngIf=\"isDark\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <circle cx=\"12\" cy=\"12\" r=\"5\" />\n            <line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"3\" />\n            <line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"23\" />\n            <line x1=\"4.22\" y1=\"4.22\" x2=\"5.64\" y2=\"5.64\" />\n            <line x1=\"18.36\" y1=\"18.36\" x2=\"19.78\" y2=\"19.78\" />\n            <line x1=\"1\" y1=\"12\" x2=\"3\" y2=\"12\" />\n            <line x1=\"21\" y1=\"12\" x2=\"23\" y2=\"12\" />\n            <line x1=\"4.22\" y1=\"19.78\" x2=\"5.64\" y2=\"18.36\" />\n            <line x1=\"18.36\" y1=\"5.64\" x2=\"19.78\" y2=\"4.22\" />\n          </svg>\n          <svg *ngIf=\"!isDark\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\" />\n          </svg>\n        </button>\n\n        <a class=\"nav-hire-btn\" href=\"mailto:veerbhadrasingh123@gmail.com\">Hire Me</a>\n      </div>\n\n      <!-- Mobile: hamburger -->\n      <button class=\"menu-toggle\" type=\"button\" [class.open]=\"menuOpen\" (click)=\"toggleMenu()\"\n        aria-label=\"Toggle navigation\" [attr.aria-expanded]=\"menuOpen\">\n        <span></span>\n        <span></span>\n        <span></span>\n      </button>\n\n    </div>\n  </nav>\n\n  <!-- Mobile drawer backdrop -->\n  <div class=\"nav-backdrop\" [class.visible]=\"menuOpen\" (click)=\"closeMenu()\" aria-hidden=\"true\"></div>\n\n  <!-- Mobile slide-in drawer -->\n  <div class=\"nav-drawer\" [class.open]=\"menuOpen\" role=\"dialog\" aria-label=\"Mobile navigation\">\n    <div class=\"drawer-header\">\n      <a class=\"brand-name\" href=\"#home\" (click)=\"closeMenu()\">\n        <span class=\"brand-v\">V</span>eer\n      </a>\n      <button class=\"drawer-close flexCenter\" (click)=\"closeMenu()\" aria-label=\"Close menu\" type=\"button\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n          <line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\" />\n          <line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\" />\n        </svg>\n      </button>\n    </div>\n\n    <ul class=\"drawer-menu\" role=\"list\">\n      <li *ngFor=\"let item of navItems; let i = index\" [style.--i]=\"i\">\n        <a [href]=\"item.href\" (click)=\"closeMenu()\">\n          <span>{{ item.label }}</span>\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M5 12h14M12 5l7 7-7 7\" />\n          </svg>\n        </a>\n      </li>\n    </ul>\n\n    <div class=\"drawer-footer\">\n      <a class=\"drawer-hire-btn\" href=\"mailto:veerbhadrasingh123@gmail.com\" (click)=\"closeMenu()\">\n        Say Hi \uD83D\uDC4B \u2014 veerbhadrasingh123&#64;gmail.com\n      </a>\n\n      <div class=\"drawer-socials\">\n        <a href=\"https://github.com/veerbhadrasolanki\" target=\"_blank\" rel=\"noreferrer\" aria-label=\"GitHub\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path\n              d=\"M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22\" />\n          </svg>\n        </a>\n        <a href=\"tel:+918081\" aria-label=\"Phone\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path\n              d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.58 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z\" />\n          </svg>\n        </a>\n\n        <button class=\"theme-toggle flexCenter drawer-theme-toggle\" (click)=\"toggleTheme()\"\n          [attr.aria-label]=\"isDark ? 'Switch to light mode' : 'Switch to dark mode'\" type=\"button\">\n          <svg *ngIf=\"isDark\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <circle cx=\"12\" cy=\"12\" r=\"5\" />\n            <line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"3\" />\n            <line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"23\" />\n            <line x1=\"4.22\" y1=\"4.22\" x2=\"5.64\" y2=\"5.64\" />\n            <line x1=\"18.36\" y1=\"18.36\" x2=\"19.78\" y2=\"19.78\" />\n            <line x1=\"1\" y1=\"12\" x2=\"3\" y2=\"12\" />\n            <line x1=\"21\" y1=\"12\" x2=\"23\" y2=\"12\" />\n            <line x1=\"4.22\" y1=\"19.78\" x2=\"5.64\" y2=\"18.36\" />\n            <line x1=\"18.36\" y1=\"5.64\" x2=\"19.78\" y2=\"4.22\" />\n          </svg>\n          <svg *ngIf=\"!isDark\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\" />\n          </svg>\n        </button>\n      </div>\n    </div>\n  </div>\n\n  <!-- \u2500\u2500 Hero \u2500\u2500 -->\n  <main id=\"home\" class=\"hero paddings\">\n    <div class=\"hero-mesh\" aria-hidden=\"true\"></div>\n\n    <div class=\"innerWidth hero-container\">\n\n      <!-- Left column: all text content -->\n      <div class=\"hero-left\">\n\n        <!-- \"Available\" badge -->\n        <div class=\"hero-badge reveal\">\n          <span class=\"hero-badge-dot\"></span>\n          Available for new opportunities\n        </div>\n\n        <!-- Headline -->\n        <h1 class=\"primaryText reveal\">\n          Hello <span class=\"wave-emoji\">\uD83D\uDC4B</span>,<br />I'm <span class=\"hero-name-gradient\">Veer Bhadra Singh<br /> Solanki.</span>\n        </h1>\n\n        <!-- Subtitle -->\n        <p class=\"secondaryText hero-copy reveal\">\n          Full-stack Developer by profession <br />\n          loves to code and build experiences.\n        </p>\n\n        <!-- CTA row -->\n        <div class=\"hero-cta reveal\">\n          <a class=\"btn-primary\" href=\"mailto:veerbhadrasingh123@gmail.com\">Say Hi \uD83D\uDC4B</a>\n          <a class=\"btn-secondary\" href=\"#portfolio\">View My Work</a>\n        </div>\n\n        <!-- Email -->\n        <a class=\"hero-email reveal\" href=\"mailto:veerbhadrasingh123@gmail.com\">\n          veerbhadrasingh123&#64;gmail.com\n        </a>\n\n        <!-- Stats row -->\n        <div class=\"hero-stats reveal\">\n          <div class=\"hero-stat\">\n            <span class=\"primaryText\">04</span>\n            <span class=\"secondaryText\">Years<br />Experience</span>\n          </div>\n          <div class=\"hero-stat-divider\"></div>\n          <div class=\"hero-stat\">\n            <span class=\"primaryText\">3</span>\n            <span class=\"secondaryText\">Major<br />Projects</span>\n          </div>\n        </div>\n\n      </div>\n\n      <!-- Right column: floating portrait -->\n      <div class=\"hero-right reveal reveal-right\">\n        <div class=\"person-stage\" aria-label=\"Portrait of Veer\">\n          <div class=\"paint-splash\" aria-hidden=\"true\"></div>\n          <img src=\"Veer.png\" alt=\"Veer Bhadra Singh Solanki\" />\n        </div>\n\n        <!-- Certificate badge overlaying portrait -->\n        <div class=\"certificate\">\n          <div class=\"certificate-mark\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 64 64\">\n              <path d=\"M32 5 38.1 19.6 54 21 41.9 31.3 45.6 47 32 38.8 18.4 47 22.1 31.3 10 21 25.9 19.6 32 5z\" />\n            </svg>\n          </div>\n          <span>CERTIFIED</span>\n          <span>FULL STACK</span>\n        </div>\n      </div>\n\n    </div>\n\n    <!-- Tech marquee strip -->\n    <div class=\"marquee-wrap\" aria-hidden=\"true\">\n      <div class=\"marquee-track\">\n        <span>C#</span><span>\u00B7</span>\n        <span>Java</span><span>\u00B7</span>\n        <span>JavaScript</span><span>\u00B7</span>\n        <span>PostgreSQL</span><span>\u00B7</span>\n        <span>MySQL</span><span>\u00B7</span>\n        <span>.NET</span><span>\u00B7</span>\n        <span>ASP.NET MVC</span><span>\u00B7</span>\n        <span>ASP.NET Web API</span><span>\u00B7</span>\n        <span>Angular</span><span>\u00B7</span>\n        <span>Ajax</span><span>\u00B7</span>\n        <span>Bootstrap</span><span>\u00B7</span>\n        <span>HTML/CSS</span><span>\u00B7</span>\n        <span>Devexpress</span><span>\u00B7</span>\n        <span>GIT</span><span>\u00B7</span>\n        <span>Oracle Agile PLM</span><span>\u00B7</span>\n        <span>RabbitMQ</span><span>\u00B7</span>\n        <span>Visual Studio 2022</span><span>\u00B7</span>\n        <span>Postman</span><span>\u00B7</span>\n        <span>Coverity</span><span>\u00B7</span>\n        <!-- duplicate for seamless loop -->\n        <span>C#</span><span>\u00B7</span>\n        <span>Java</span><span>\u00B7</span>\n        <span>JavaScript</span><span>\u00B7</span>\n        <span>PostgreSQL</span><span>\u00B7</span>\n        <span>MySQL</span><span>\u00B7</span>\n        <span>.NET</span><span>\u00B7</span>\n        <span>ASP.NET MVC</span><span>\u00B7</span>\n        <span>ASP.NET Web API</span><span>\u00B7</span>\n        <span>Angular</span><span>\u00B7</span>\n        <span>Ajax</span><span>\u00B7</span>\n        <span>Bootstrap</span><span>\u00B7</span>\n        <span>HTML/CSS</span><span>\u00B7</span>\n        <span>Devexpress</span><span>\u00B7</span>\n        <span>GIT</span><span>\u00B7</span>\n        <span>Oracle Agile PLM</span><span>\u00B7</span>\n        <span>RabbitMQ</span><span>\u00B7</span>\n        <span>Visual Studio 2022</span><span>\u00B7</span>\n        <span>Postman</span><span>\u00B7</span>\n        <span>Coverity</span><span>\u00B7</span>\n      </div>\n    </div>\n  </main>\n\n  <!-- \u2500\u2500 Experience \u2500\u2500 -->\n  <section class=\"work-section paddings\" id=\"experience\">\n    <div class=\"innerWidth work-container flexCenter\">\n      <div class=\"history-header flexCenter reveal\">\n        <div>\n          <span class=\"history-kicker\">Career History</span>\n          <h2 class=\"primaryText\">My Work Experience</h2>\n        </div>\n        <p class=\"history-summary\">\n          From frontend foundations to enterprise application delivery, each role added a sharper layer to the craft.\n        </p>\n      </div>\n\n      <div class=\"experience-list\">\n        <article class=\"experience-row reveal\" *ngFor=\"let item of experiences; let i = index\"\n          [class.active]=\"i === activeExperienceIndex\" [class.past]=\"i < activeExperienceIndex\"\n          [style.--accent]=\"item.accent\">\n          <div class=\"experience-company-cell\">\n            <div class=\"company-logo flexCenter\" [style.background-image]=\"'url(' + item.logo + ')'\"\n              aria-hidden=\"true\">\n            </div>\n\n            <div class=\"experience-company\">\n              <span class=\"experience-count\">0{{ i + 1 }}</span>\n              <h3>{{ item.role }}</h3>\n              <p class=\"company-sub\"><strong>{{ item.company }}</strong> &bull; {{ item.period }}</p>\n            </div>\n          </div>\n          <div class=\"experience-role\">\n            <p class=\"experience-detail\">{{ item.detail }}</p>\n          </div>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <!-- \u2500\u2500 Technical Skills \u2500\u2500 -->\n  <section class=\"skills-section paddings\" id=\"skills\">\n    <div class=\"innerWidth skills-container\">\n      <div class=\"section-heading skills-heading flexCenter reveal\">\n        <div>\n          <span class=\"history-kicker\">Stack</span>\n          <h2 class=\"primaryText\">Technical Skills</h2>\n        </div>\n        <p>Languages, frameworks, databases, and tools I use to build reliable application software.</p>\n      </div>\n\n      <div class=\"skills-grid\">\n        <article class=\"skill-card reveal\" *ngFor=\"let group of skillGroups\" [style.--accent]=\"group.accent\">\n          <div class=\"skill-card-header\">\n            <span class=\"skill-mark\">{{ group.mark }}</span>\n            <h3>{{ group.category }}</h3>\n          </div>\n\n          <div class=\"skill-tags\">\n            <span *ngFor=\"let skill of group.skills\">{{ skill }}</span>\n          </div>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <!-- \u2500\u2500 Portfolio \u2500\u2500 -->\n  <section class=\"portfolio-section paddings\" id=\"portfolio\">\n    <div class=\"innerWidth portfolio-container flexCenter\">\n      <div class=\"section-heading flexCenter reveal\">\n        <div>\n          <h2 class=\"primaryText\">My Latest Works</h2>\n          <p>Perfect solution for digital experience</p>\n        </div>\n        <a class=\"explore-link\" href=\"https://github.com/veerbhadrasolanki\" target=\"_blank\" rel=\"noreferrer\">\n          Explore More Works\n        </a>\n      </div>\n\n      <div class=\"showcase-grid flexCenter\">\n        <article class=\"project-card reveal\" *ngFor=\"let project of projects\">\n          <div class=\"project-visual\" [class]=\"project.visual\">\n            <div class=\"window-bar\">\n              <span></span>\n              <span></span>\n              <span></span>\n            </div>\n            <div class=\"visual-lines\">\n              <span></span>\n              <span></span>\n              <span></span>\n            </div>\n          </div>\n          <div class=\"project-info\">\n            <h3>{{ project.name }}</h3>\n            <p>{{ project.tagline }}</p>\n            <span>{{ project.stack }}</span>\n          </div>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <!-- \u2500\u2500 Footer \u2500\u2500 -->\n  <footer class=\"footer-section paddings\" id=\"contact\">\n    <div class=\"innerWidth footer-container reveal\">\n      <nav class=\"footer-links\" aria-label=\"Social links\">\n        <a href=\"mailto:veerbhadrasingh123@gmail.com\">Email</a>\n        <a href=\"https://www.linkedin.com/in/veerbhadrasolanki/\" target=\"_blank\" rel=\"noreferrer\">LinkedIn</a>\n        <a href=\"https://github.com/veerbhadrasolanki\" target=\"_blank\" rel=\"noreferrer\">GitHub</a>\n        <a href=\"https://twitter.com/VeerBhadra081\" target=\"_blank\" rel=\"noreferrer\">Twitter</a>\n      </nav>\n      <p class=\"footer-credit\">\n        Made with \u2764\uFE0F and\n        <span class=\"angular-mark\" aria-label=\"Angular\" title=\"Angular\">\n          <svg viewBox=\"0 0 256 272\" aria-hidden=\"true\">\n            <defs>\n              <linearGradient id=\"angularLogoGradient\" x1=\"16\" x2=\"240\" y1=\"136\" y2=\"136\"\n                gradientUnits=\"userSpaceOnUse\">\n                <stop stop-color=\"#dd0031\" />\n                <stop offset=\"1\" stop-color=\"#c3002f\" />\n              </linearGradient>\n            </defs>\n            <path fill=\"url(#angularLogoGradient)\" d=\"M128 0 16 40l17.1 148.3L128 272l94.9-83.7L240 40 128 0z\" />\n            <path fill=\"#fff\"\n              d=\"M128 32 57.5 190h26.3l14.2-35.6h59.9l14.2 35.6h26.4L128 32zm20.5 100.5h-41L128 83.3l20.5 49.2z\" />\n          </svg>\n        </span>\n      </p>\n    </div>\n  </footer>\n\n</div>\n\n<router-outlet />\n", styles: [":host {\n  display: block;\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   SHELL\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.site-shell {\n  min-height: 100vh;\n  overflow-x: clip;\n  background: var(--color-bg);\n  color: var(--color-ink);\n  transition: background var(--transition-slow), color var(--transition-slow);\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   LAYOUT UTILITIES\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.innerWidth {\n  width: 100%;\n  max-width: 1280px;\n  margin: 0 auto;\n}\n\n.paddings {\n  padding: 1.5rem;\n\n  @media (min-width: 640px) {\n    padding: 2rem 4rem;\n  }\n}\n\n.flexCenter {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   TYPOGRAPHY TOKENS\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.primaryText {\n  display: block;\n  font-family: var(--font-heading);\n  font-size: 3rem;\n  font-weight: 800;\n  line-height: 1.12;\n  letter-spacing: -0.02em;\n\n  @media (min-width: 1024px) {\n    font-size: 3.75rem;\n  }\n\n  @media (max-width: 640px) {\n    font-size: 2.4rem;\n  }\n}\n\n.secondaryText {\n  display: block;\n  font-family: var(--font-body);\n  font-size: 1.1rem;\n  font-weight: 500;\n  line-height: 1.8;\n  color: var(--color-muted);\n  letter-spacing: 0;\n\n  @media (max-width: 640px) {\n    font-size: 1rem;\n    line-height: 1.65;\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   CUSTOM CURSOR\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.cursor-dot {\n  position: fixed;\n  z-index: 9999;\n  pointer-events: none;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--color-teal);\n  transform: translate(-50%, -50%);\n  transition: left 0.04s linear, top 0.04s linear, transform 0.2s ease, background 0.2s ease;\n  mix-blend-mode: multiply;\n\n  [data-theme=\"dark\"] & {\n    mix-blend-mode: screen;\n  }\n\n  @media (max-width: 768px) {\n    display: none;\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   SCROLL PROGRESS BAR\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.scroll-progress {\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 200;\n  height: 3px;\n  background: linear-gradient(90deg, var(--color-teal), var(--color-orange));\n  border-radius: 0 2px 2px 0;\n  transition: width 0.1s linear;\n  transform-origin: left;\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   NAVBAR\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.navbar {\n  position: sticky;\n  top: 0;\n  z-index: 100;\n  background: var(--nav-bg);\n  backdrop-filter: blur(16px) saturate(1.6);\n  -webkit-backdrop-filter: blur(16px) saturate(1.6);\n  border-bottom: 1px solid transparent;\n  transition: border-color 0.25s ease, box-shadow 0.25s ease,\n    background var(--transition-slow);\n\n  &.scrolled {\n    border-color: var(--nav-border);\n    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);\n  }\n}\n\n.nav-container {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.85rem 1.5rem;\n\n  @media (min-width: 640px) {\n    padding: 0.85rem 4rem;\n  }\n}\n\n/* \u2500\u2500\u2500 Brand \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.brand-name {\n  font-family: var(--font-heading);\n  font-size: 1.6rem;\n  font-weight: 900;\n  text-decoration: none;\n  letter-spacing: -0.03em;\n  color: var(--color-ink);\n  flex-shrink: 0;\n  transition: opacity 0.2s ease;\n\n  &:hover {\n    opacity: .75;\n  }\n}\n\n.brand-v {\n  background: linear-gradient(135deg, var(--color-teal), var(--color-orange));\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n/* \u2500\u2500\u2500 Desktop nav links (pill container) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.nav-menu {\n  display: flex;\n  align-items: center;\n  gap: 0.2rem;\n  list-style: none;\n  padding: 0.35rem 0.5rem;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--color-ink) 5%, transparent);\n  border: 1px solid var(--color-border);\n\n  a {\n    display: block;\n    padding: 0.42rem 1rem;\n    border-radius: 999px;\n    color: var(--color-muted);\n    font-family: var(--font-heading);\n    font-size: 0.84rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    text-decoration: none;\n    transition: color 0.2s ease, background 0.2s ease;\n\n    &:hover {\n      color: var(--color-ink);\n      background: color-mix(in srgb, var(--color-ink) 8%, transparent);\n    }\n  }\n\n  @media (max-width: 768px) {\n    display: none;\n  }\n}\n\n/* \u2500\u2500\u2500 Desktop right actions \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.nav-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  flex-shrink: 0;\n\n  @media (max-width: 768px) {\n    display: none;\n  }\n}\n\n.nav-hire-btn {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.52rem 1.3rem;\n  border-radius: 999px;\n  background: linear-gradient(135deg, var(--color-teal),\n      color-mix(in srgb, var(--color-teal) 65%, var(--color-orange)));\n  color: #fff;\n  font-family: var(--font-heading);\n  font-size: 0.86rem;\n  font-weight: 700;\n  text-decoration: none;\n  box-shadow: 0 4px 16px var(--color-teal-glow);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;\n\n  &:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 8px 24px var(--color-teal-glow);\n    filter: brightness(1.08);\n  }\n}\n\n/* \u2500\u2500\u2500 Theme toggle (shared desktop + drawer) \u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.theme-toggle {\n  width: 2.4rem;\n  height: 2.4rem;\n  border: 1px solid var(--color-border);\n  border-radius: 999px;\n  background: var(--color-surface);\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background var(--transition-slow);\n\n  &:hover {\n    transform: scale(1.1) rotate(18deg);\n    box-shadow: var(--shadow-glow-teal);\n  }\n\n  svg {\n    width: 1.1rem;\n    height: 1.1rem;\n    stroke: var(--color-teal);\n    fill: none;\n    stroke-width: 2;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n    transition: stroke var(--transition-slow);\n  }\n}\n\n/* \u2500\u2500\u2500 Hamburger (mobile only) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.menu-toggle {\n  display: none;\n  width: 2.75rem;\n  height: 2.75rem;\n  border: 1px solid var(--color-border);\n  border-radius: 12px;\n  background: var(--color-surface);\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  flex-shrink: 0;\n  transition: background 0.2s ease, transform 0.2s ease;\n\n  &:hover {\n    transform: scale(1.06);\n  }\n\n  span {\n    display: block;\n    width: 1.1rem;\n    height: 2px;\n    border-radius: 2px;\n    background: var(--color-ink);\n    transform-origin: center;\n    transition: transform 0.3s cubic-bezier(.4, 0, .2, 1), opacity 0.25s ease, width 0.3s ease;\n  }\n\n  &.open span:nth-child(1) {\n    transform: translateY(7px) rotate(45deg);\n  }\n\n  &.open span:nth-child(2) {\n    opacity: 0;\n    width: 0;\n  }\n\n  &.open span:nth-child(3) {\n    transform: translateY(-7px) rotate(-45deg);\n  }\n\n  @media (max-width: 768px) {\n    display: flex;\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   MOBILE DRAWER\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n\n/* Frosted backdrop */\n.nav-backdrop {\n  display: none;\n  position: fixed;\n  inset: 0;\n  z-index: 149;\n  background: rgba(8, 15, 24, 0.55);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.35s ease;\n\n  &.visible {\n    opacity: 1;\n    pointer-events: auto;\n  }\n\n  @media (max-width: 768px) {\n    display: block;\n  }\n}\n\n/* Drawer panel \u2014 slides in from right */\n.nav-drawer {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 150;\n  width: min(22rem, 100vw);\n  flex-direction: column;\n  background: var(--color-surface);\n  border-left: 1px solid var(--color-border);\n  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.2);\n  transform: translateX(105%);\n  transition: transform 0.4s cubic-bezier(.4, 0, .2, 1),\n    background var(--transition-slow);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n\n  /* Only show on mobile */\n  display: none;\n\n  @media (max-width: 768px) {\n    display: flex;\n  }\n\n  &.open {\n    transform: translateX(0);\n  }\n}\n\n/* Drawer header */\n.drawer-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1.25rem 1.5rem;\n  border-bottom: 1px solid var(--color-border);\n  flex-shrink: 0;\n}\n\n.drawer-close {\n  width: 2.5rem;\n  height: 2.5rem;\n  border: 1px solid var(--color-border);\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--color-ink) 5%, transparent);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s ease, transform 0.2s ease;\n\n  &:hover {\n    background: color-mix(in srgb, var(--color-orange) 10%, transparent);\n    transform: rotate(90deg);\n  }\n\n  svg {\n    width: 1.1rem;\n    height: 1.1rem;\n    stroke: var(--color-ink);\n    fill: none;\n    stroke-width: 2.5;\n    stroke-linecap: round;\n  }\n}\n\n/* Drawer nav links */\n.drawer-menu {\n  flex: 1;\n  list-style: none;\n  padding: 1.5rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n\n  li {\n    opacity: 0;\n    transform: translateX(20px);\n    transition: opacity 0.35s ease, transform 0.35s ease;\n    transition-delay: calc(var(--i, 0) * 0.06s + 0.1s);\n\n    .nav-drawer.open & {\n      opacity: 1;\n      transform: translateX(0);\n    }\n  }\n\n  a {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0.95rem 1.1rem;\n    border-radius: 12px;\n    color: var(--color-ink);\n    font-family: var(--font-heading);\n    font-size: 1.05rem;\n    font-weight: 700;\n    text-decoration: none;\n    text-transform: uppercase;\n    letter-spacing: 0.04em;\n    transition: background 0.2s ease, color 0.2s ease, padding-left 0.2s ease;\n\n    svg {\n      width: 1rem;\n      height: 1rem;\n      stroke: var(--color-muted);\n      fill: none;\n      stroke-width: 2;\n      stroke-linecap: round;\n      stroke-linejoin: round;\n      flex-shrink: 0;\n      transition: stroke 0.2s ease, transform 0.2s ease;\n    }\n\n    &:hover {\n      background: color-mix(in srgb, var(--color-teal) 8%, transparent);\n      color: var(--color-teal);\n      padding-left: 1.4rem;\n\n      svg {\n        stroke: var(--color-teal);\n        transform: translateX(4px);\n      }\n    }\n  }\n}\n\n/* Drawer footer */\n.drawer-footer {\n  padding: 1.25rem 1.5rem 2.5rem;\n  border-top: 1px solid var(--color-border);\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n  flex-shrink: 0;\n}\n\n.drawer-hire-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.9rem 1.25rem;\n  border-radius: 14px;\n  background: linear-gradient(135deg, var(--color-teal),\n      color-mix(in srgb, var(--color-teal) 60%, var(--color-orange)));\n  color: #fff;\n  font-family: var(--font-heading);\n  font-size: 0.88rem;\n  font-weight: 700;\n  text-align: center;\n  text-decoration: none;\n  box-shadow: 0 6px 20px var(--color-teal-glow);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;\n\n  &:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 10px 28px var(--color-teal-glow);\n    filter: brightness(1.08);\n  }\n}\n\n/* Social / utility icons row */\n.drawer-socials {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n\n  >a,\n  .drawer-theme-toggle {\n    width: 2.75rem;\n    height: 2.75rem;\n    border-radius: 12px;\n    border: 1px solid var(--color-border);\n    background: color-mix(in srgb, var(--color-ink) 4%, transparent);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    text-decoration: none;\n    cursor: pointer;\n    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;\n\n    svg {\n      width: 1.1rem;\n      height: 1.1rem;\n      stroke: var(--color-muted);\n      fill: none;\n      stroke-width: 2;\n      stroke-linecap: round;\n      stroke-linejoin: round;\n      transition: stroke 0.2s ease;\n    }\n\n    &:hover {\n      background: color-mix(in srgb, var(--color-teal) 10%, transparent);\n      border-color: var(--color-teal);\n      transform: translateY(-2px);\n\n      svg {\n        stroke: var(--color-teal);\n      }\n    }\n  }\n\n  /* Override shared theme-toggle defaults inside the drawer */\n  .drawer-theme-toggle {\n    border-radius: 12px;\n    box-shadow: none;\n\n    &:hover {\n      transform: translateY(-2px);\n      box-shadow: none;\n    }\n  }\n}\n\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   HERO\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.hero {\n  position: relative;\n  overflow: hidden;\n  padding-top: 2.5rem;\n  padding-bottom: 2rem;\n  background: var(--gradient-hero);\n  transition: background var(--transition-slow);\n}\n\n/* Rotating gradient mesh */\n.hero-mesh {\n  position: absolute;\n  inset: -30%;\n  z-index: 0;\n  border-radius: 50%;\n  background: var(--gradient-mesh);\n  animation: meshSpin 20s linear infinite;\n  opacity: .45;\n  pointer-events: none;\n}\n\n/* Two-column grid wrapper */\n.hero-container {\n  position: relative;\n  z-index: 2;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  align-items: center;\n  gap: 3rem;\n  padding-top: 1rem;\n  padding-bottom: 3rem;\n\n  @media (max-width: 960px) {\n    grid-template-columns: 1fr;\n    text-align: center;\n    gap: 2.5rem;\n    padding-bottom: 1.5rem;\n  }\n}\n\n/* \u2500\u2500\u2500 Left column \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.hero-left {\n  display: flex;\n  flex-direction: column;\n  gap: 1.75rem;\n  z-index: 3;\n\n  @media (max-width: 960px) {\n    align-items: center;\n  }\n}\n\n/* \"Available\" badge */\n.hero-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.55rem;\n  padding: 0.4rem 1rem 0.4rem 0.75rem;\n  border-radius: 999px;\n  border: 1px solid color-mix(in srgb, var(--color-teal) 30%, transparent);\n  background: color-mix(in srgb, var(--color-teal) 8%, transparent);\n  color: var(--color-teal);\n  font-size: 0.82rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  width: fit-content;\n}\n\n.hero-badge-dot {\n  display: block;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--color-teal);\n  box-shadow: 0 0 0 0 var(--color-teal-glow);\n  animation: pulse 2s ease-in-out infinite;\n}\n\n/* Gradient \"Veer.\" in headline */\n.hero-name-gradient {\n  background: linear-gradient(135deg, var(--color-teal) 30%, var(--color-orange));\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n/* Waving Hand Emoji Animation */\n.wave-emoji {\n  display: inline-block;\n  transform-origin: 70% 70%;\n  animation: waveHand 2.2s infinite;\n}\n\n@keyframes waveHand {\n  0% { transform: rotate( 0.0deg) }\n  10% { transform: rotate(14.0deg) }\n  20% { transform: rotate(-8.0deg) }\n  30% { transform: rotate(14.0deg) }\n  40% { transform: rotate(-4.0deg) }\n  50% { transform: rotate(10.0deg) }\n  60% { transform: rotate( 0.0deg) }\n  100% { transform: rotate( 0.0deg) }\n}\n\n/* Subtitle */\n.hero-copy {\n  max-width: 28rem;\n  color: var(--color-muted);\n  line-height: 1.85;\n}\n\n/* CTA buttons */\n.hero-cta {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n\n  @media (max-width: 960px) {\n    justify-content: center;\n  }\n}\n\n.btn-primary {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.78rem 1.65rem;\n  border-radius: 999px;\n  background: var(--color-teal);\n  color: #fff;\n  font-family: var(--font-heading);\n  font-weight: 700;\n  font-size: 0.95rem;\n  text-decoration: none;\n  box-shadow: 0 8px 24px var(--color-teal-glow);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;\n\n  &:hover {\n    background: color-mix(in srgb, var(--color-teal) 85%, #000);\n    transform: translateY(-3px);\n    box-shadow: 0 14px 32px var(--color-teal-glow);\n  }\n}\n\n.btn-secondary {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.78rem 1.65rem;\n  border-radius: 999px;\n  border: 1.5px solid var(--color-border);\n  background: transparent;\n  color: var(--color-ink);\n  font-family: var(--font-heading);\n  font-weight: 700;\n  font-size: 0.95rem;\n  text-decoration: none;\n  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background 0.2s ease;\n\n  &:hover {\n    border-color: var(--color-teal);\n    color: var(--color-teal);\n    background: color-mix(in srgb, var(--color-teal) 6%, transparent);\n    transform: translateY(-3px);\n  }\n}\n\n/* Email link */\n.hero-email {\n  display: inline-block;\n  color: var(--color-orange);\n  font-family: var(--font-body);\n  font-weight: 700;\n  font-size: 0.92rem;\n  text-decoration: none;\n  letter-spacing: -0.01em;\n  transition: color 0.2s ease, text-shadow 0.2s ease;\n\n  &:hover {\n    text-shadow: 0 0 20px var(--color-orange-glow);\n  }\n}\n\n/* Stats row */\n.hero-stats {\n  display: flex;\n  align-items: center;\n  gap: 1.5rem;\n  flex-wrap: wrap;\n  padding-top: 0.5rem;\n\n  @media (max-width: 960px) {\n    justify-content: center;\n  }\n}\n\n.hero-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n\n  .primaryText {\n    font-size: 2rem;\n    line-height: 1;\n    background: linear-gradient(135deg, var(--color-teal), var(--color-orange));\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;\n\n    @media (max-width: 640px) {\n      font-size: 1.65rem;\n    }\n  }\n\n  .secondaryText {\n    font-size: 0.8rem;\n    line-height: 1.4;\n  }\n}\n\n.hero-stat-divider {\n  width: 1px;\n  height: 2.5rem;\n  background: var(--color-border);\n  border-radius: 1px;\n  flex-shrink: 0;\n}\n\n/* \u2500\u2500\u2500 Right column \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.hero-right {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n  z-index: 3;\n  min-height: 30rem;\n\n  @media (max-width: 960px) {\n    min-height: 26rem;\n    align-items: center;\n  }\n}\n\n/* \u2500\u2500\u2500 Person portrait \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.person-stage {\n  position: relative;\n  width: min(26rem, 100%);\n  height: 34rem;\n  margin-top: 2.5rem;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n\n  img {\n    position: relative;\n    z-index: 2;\n    width: 100%;\n    object-fit: contain;\n    filter: drop-shadow(0 28px 28px rgba(0, 0, 0, 0.22));\n    animation: floatY 5s ease-in-out infinite;\n  }\n\n  @media (max-width: 960px) {\n    width: min(22rem, 88vw);\n    height: 28rem;\n\n    img {\n      max-height: 27rem;\n    }\n  }\n}\n\n/* Blob splash behind portrait */\n.paint-splash {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  z-index: 1;\n  width: 22rem;\n  height: 22rem;\n  transform: translate(-50%, -45%);\n  background: linear-gradient(135deg, var(--color-teal), #3fb8b5);\n  animation: blobMorph 8s ease-in-out infinite;\n  opacity: .88;\n\n  [data-theme=\"dark\"] & {\n    opacity: .5;\n  }\n\n  @media (max-width: 960px) {\n    width: 18rem;\n    height: 18rem;\n  }\n}\n\n/* Certificate badge \u2014 bottom-right of portrait */\n.certificate {\n  position: absolute;\n  bottom: 1.5rem;\n  right: 0.5rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.2rem;\n  padding: 0.9rem 1.1rem;\n  border-radius: 16px;\n  background: var(--color-surface);\n  border: 1px solid var(--color-border);\n  box-shadow: var(--shadow-card);\n  text-align: center;\n  font-family: var(--font-heading);\n  font-size: 0.72rem;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  z-index: 10;\n  backdrop-filter: blur(10px);\n  transition: background var(--transition-slow), box-shadow 0.2s ease;\n\n  &:hover {\n    box-shadow: var(--shadow-glow-teal);\n  }\n\n  span:last-child {\n    color: var(--color-muted);\n    font-size: 0.68rem;\n  }\n\n  @media (max-width: 960px) {\n    bottom: 0;\n    right: 0;\n  }\n}\n\n.certificate-mark {\n  width: 2.6rem;\n  height: 2.6rem;\n  margin-bottom: 0.25rem;\n  color: var(--color-orange);\n  animation: floatY 4s ease-in-out infinite;\n  animation-delay: 1s;\n\n  svg {\n    width: 100%;\n    fill: currentColor;\n  }\n}\n\n/* \u2500\u2500\u2500 Marquee strip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n.marquee-wrap {\n  position: relative;\n  z-index: 5;\n  margin-top: 3rem;\n  overflow: hidden;\n  padding: 1rem 0;\n  border-top: 1px solid var(--color-border);\n  background: var(--color-surface);\n  opacity: .9;\n}\n\n.marquee-track {\n  display: flex;\n  gap: 2.5rem;\n  width: max-content;\n  animation: marqueeScroll 22s linear infinite;\n  font-family: var(--font-heading);\n  font-size: 0.9rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--color-muted);\n\n  span {\n    white-space: nowrap;\n    flex-shrink: 0;\n    transition: color 0.2s ease;\n\n    &:hover {\n      color: var(--color-teal);\n    }\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   SECTION SURFACES\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.portfolio-section,\n.skills-section,\n.footer-section {\n  background: var(--color-surface);\n  transition: background var(--transition-slow);\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   EXPERIENCE\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.portfolio-container {\n  flex-direction: column;\n  gap: 2.5rem;\n}\n\n.work-section {\n  min-height: 175vh;\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--color-teal) 5%, transparent), transparent 28%),\n    var(--color-bg);\n  transition: background var(--transition-slow);\n}\n\n.work-container {\n  position: sticky;\n  top: 5.25rem;\n  min-height: calc(100vh - 6rem);\n  flex-direction: column;\n  align-items: stretch;\n  justify-content: center;\n  gap: 2rem;\n  padding-block: 2rem;\n}\n\n.history-header {\n  width: 100%;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 2rem;\n}\n\n.history-kicker {\n  display: block;\n  margin-bottom: 0.45rem;\n  color: var(--color-orange);\n  font-family: var(--font-heading);\n  font-size: 0.88rem;\n  font-weight: 800;\n  letter-spacing: 0;\n  text-transform: uppercase;\n}\n\n.history-summary {\n  max-width: 29rem;\n  color: var(--color-muted);\n  font-size: 1rem;\n  line-height: 1.75;\n}\n\n.experience-list {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.experience-row {\n  --accent: var(--color-teal);\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(18rem, 1.15fr);\n  align-items: center;\n  gap: clamp(1.25rem, 3vw, 3rem);\n  overflow: hidden;\n  padding: 1.35rem;\n  border: 1px solid var(--color-border);\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--color-surface) 92%, transparent);\n  box-shadow: 0 10px 28px rgba(13, 47, 63, 0.06);\n  opacity: 0.58;\n  transform: scale(0.985);\n  transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.25s ease,\n    box-shadow 0.25s ease, background var(--transition-slow);\n\n  &::before {\n    content: '';\n    position: absolute;\n    inset: 0 auto 0 0;\n    width: 4px;\n    background: var(--accent);\n    opacity: 0.2;\n    transition: opacity 0.25s ease;\n  }\n\n  &.past {\n    opacity: 0.76;\n  }\n\n  &.active {\n    border-color: color-mix(in srgb, var(--accent) 52%, var(--color-border));\n    box-shadow: 0 18px 46px color-mix(in srgb, var(--accent) 15%, transparent);\n    opacity: 1;\n    transform: scale(1);\n\n    &::before {\n      opacity: 1;\n    }\n  }\n\n  &:hover {\n    border-color: color-mix(in srgb, var(--accent) 42%, var(--color-border));\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n\n.experience-company-cell {\n  display: flex;\n  align-items: center;\n  gap: 1.15rem;\n  min-width: 0;\n}\n\n.company-logo {\n  width: 3.6rem;\n  height: 3.6rem;\n  flex: 0 0 3.6rem;\n  border-radius: 12px;\n  background-color: color-mix(in srgb, var(--color-bg) 70%, var(--color-surface));\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: contain;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-border) 80%, transparent);\n  transition: transform 0.25s ease;\n\n  .experience-row.active &,\n  .experience-row:hover & {\n    transform: scale(1.05);\n  }\n}\n\n.experience-company {\n  min-width: 0;\n}\n\n.experience-count {\n  display: inline-flex;\n  margin-bottom: 0.25rem;\n  color: var(--accent);\n  font-family: var(--font-heading);\n  font-size: 0.85rem;\n  font-weight: 800;\n  line-height: 1;\n}\n\n.experience-row h3 {\n  margin-bottom: 0.2rem;\n  color: var(--color-ink);\n  font-family: var(--font-heading);\n  font-size: clamp(1.08rem, 1.8vw, 1.35rem);\n  font-weight: 800;\n  line-height: 1.25;\n}\n\n.company-sub {\n  color: var(--color-muted);\n  font-family: var(--font-heading);\n  font-size: 0.92rem;\n  font-weight: 500;\n  line-height: 1.45;\n\n  strong {\n    color: var(--color-ink);\n    font-weight: 750;\n  }\n}\n\n.experience-role {\n  min-width: 0;\n}\n\n.experience-detail {\n  color: var(--color-muted);\n  font-size: 1rem;\n  line-height: 1.65;\n}\n\n@media (max-width: 900px) {\n  .work-section {\n    min-height: auto;\n  }\n\n  .work-container {\n    position: relative;\n    top: auto;\n    min-height: auto;\n    padding-block: 0;\n  }\n\n  .history-header {\n    align-items: flex-start;\n  }\n}\n\n@media (max-width: 700px) {\n  .history-header {\n    flex-direction: column;\n    align-items: center;\n    gap: 1rem;\n    text-align: center;\n  }\n\n  .history-header,\n  .history-summary {\n    justify-content: center;\n    margin-inline: auto;\n  }\n\n  .experience-row {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    padding: 1.15rem;\n    border-radius: 14px;\n    opacity: 1;\n    transform: none;\n  }\n\n  .experience-company-cell {\n    align-items: flex-start;\n  }\n\n  .experience-detail {\n    line-height: 1.6;\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   TECHNICAL SKILLS\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.skills-container {\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n\n.skills-heading {\n  p {\n    max-width: 32rem;\n    color: var(--color-muted);\n    line-height: 1.75;\n  }\n}\n\n.skills-grid {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 1rem;\n\n  @media (max-width: 1100px) {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n  @media (max-width: 760px) {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  @media (max-width: 520px) {\n    grid-template-columns: 1fr;\n  }\n}\n\n.skill-card {\n  --accent: var(--color-teal);\n  display: flex;\n  min-height: 15rem;\n  flex-direction: column;\n  gap: 1.25rem;\n  padding: 1.2rem;\n  border: 1px solid var(--color-border);\n  border-radius: 16px;\n  background: var(--color-bg);\n  box-shadow: 0 10px 28px rgba(13, 47, 63, 0.05);\n  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease,\n    background var(--transition-slow);\n\n  &:hover {\n    transform: translateY(-5px);\n    border-color: color-mix(in srgb, var(--accent) 45%, var(--color-border));\n    box-shadow: 0 16px 38px color-mix(in srgb, var(--accent) 13%, transparent);\n  }\n}\n\n.skill-card-header {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n\n  h3 {\n    color: var(--color-ink);\n    font-family: var(--font-heading);\n    font-size: 1.15rem;\n    font-weight: 800;\n    line-height: 1.2;\n  }\n}\n\n.skill-mark {\n  display: grid;\n  width: 2.35rem;\n  height: 2.35rem;\n  flex: 0 0 2.35rem;\n  place-items: center;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--accent) 14%, transparent);\n  color: var(--accent);\n  font-family: var(--font-heading);\n  font-size: 0.8rem;\n  font-weight: 900;\n}\n\n.skill-tags {\n  display: flex;\n  align-content: flex-start;\n  gap: 0.6rem;\n  flex: 1;\n  flex-wrap: wrap;\n\n  span {\n    display: inline-flex;\n    align-items: center;\n    min-height: 2rem;\n    padding: 0.35rem 0.7rem;\n    border: 1px solid color-mix(in srgb, var(--accent) 24%, var(--color-border));\n    border-radius: 999px;\n    background: color-mix(in srgb, var(--accent) 7%, transparent);\n    color: var(--color-ink);\n    font-size: 0.88rem;\n    font-weight: 650;\n    line-height: 1.2;\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   PORTFOLIO\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.section-heading {\n  width: 100%;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 2rem;\n  flex-wrap: wrap;\n\n  p {\n    margin-top: 0.6rem;\n    color: var(--color-muted);\n  }\n\n  @media (max-width: 640px) {\n    justify-content: center;\n    text-align: center;\n  }\n}\n\n.explore-link {\n  color: var(--color-orange);\n  font-family: var(--font-heading);\n  font-size: 1.1rem;\n  font-weight: 700;\n  text-decoration: none;\n  position: relative;\n  padding-bottom: 2px;\n\n  &::after {\n    content: '';\n    position: absolute;\n    bottom: 0;\n    left: 0;\n    width: 100%;\n    height: 2px;\n    border-radius: 2px;\n    background: var(--color-orange);\n    transform: scaleX(0);\n    transform-origin: right;\n    transition: transform 0.25s ease;\n  }\n\n  &:hover::after {\n    transform: scaleX(1);\n    transform-origin: left;\n  }\n}\n\n.showcase-grid {\n  width: 100%;\n  gap: 1.75rem;\n  flex-wrap: wrap;\n  justify-content: space-around;\n\n  /* stagger reveal delays */\n  .reveal:nth-child(1) {\n    transition-delay: 0s;\n  }\n\n  .reveal:nth-child(2) {\n    transition-delay: 0.12s;\n  }\n\n  .reveal:nth-child(3) {\n    transition-delay: 0.24s;\n  }\n}\n\n.project-card {\n  width: min(25rem, 100%);\n  overflow: hidden;\n  border-radius: var(--radius-card);\n  background: var(--color-bg);\n  border: 1px solid var(--color-border);\n  box-shadow: var(--shadow-card);\n  transition: transform 0.3s cubic-bezier(.4, 0, .2, 1), box-shadow 0.3s ease,\n    border-color 0.3s ease;\n\n  &:hover {\n    transform: translateY(-8px) scale(1.01);\n    box-shadow: var(--shadow-card-hover);\n    border-color: var(--color-teal);\n  }\n}\n\n.project-visual {\n  position: relative;\n  height: 13rem;\n  padding: 1.1rem;\n  color: #fff;\n  background: var(--color-teal);\n  overflow: hidden;\n\n  &::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(to top, rgba(0, 0, 0, .35), transparent 60%);\n    opacity: 0;\n    transition: opacity 0.3s ease;\n  }\n\n  .project-card:hover &::after {\n    opacity: 1;\n  }\n\n  &.visual-code {\n    background: linear-gradient(135deg, #0d2f3f, #286f6c);\n  }\n\n  &.visual-chat {\n    background: linear-gradient(135deg, #f2704e, #eec048);\n  }\n\n  &.visual-data {\n    background: linear-gradient(135deg, #286f6c, #eec048);\n  }\n}\n\n.window-bar {\n  display: flex;\n  gap: 0.45rem;\n  margin-bottom: 1.4rem;\n  position: relative;\n  z-index: 2;\n\n  span {\n    width: 0.65rem;\n    height: 0.65rem;\n    border-radius: 50%;\n    background: rgba(255, 255, 255, .7);\n  }\n}\n\n.visual-lines {\n  display: grid;\n  gap: 0.72rem;\n  position: relative;\n  z-index: 2;\n\n  span {\n    display: block;\n    height: 1.1rem;\n    border-radius: 8px;\n    background: rgba(255, 255, 255, .65);\n    transition: width 0.4s ease;\n  }\n\n  span:nth-child(1) {\n    width: 76%;\n  }\n\n  span:nth-child(2) {\n    width: 54%;\n  }\n\n  span:nth-child(3) {\n    width: 88%;\n  }\n\n  .project-card:hover & {\n    span:nth-child(1) {\n      width: 90%;\n    }\n\n    span:nth-child(2) {\n      width: 72%;\n    }\n\n    span:nth-child(3) {\n      width: 60%;\n    }\n  }\n}\n\n.project-info {\n  padding: 1.4rem;\n\n  h3 {\n    font-family: var(--font-heading);\n    margin-bottom: 0.5rem;\n    font-size: 1.25rem;\n    font-weight: 700;\n    transition: color 0.2s ease;\n  }\n\n  .project-card:hover & h3 {\n    color: var(--color-teal);\n  }\n\n  p {\n    min-height: 3rem;\n    color: var(--color-muted);\n    line-height: 1.55;\n  }\n\n  span {\n    display: inline-block;\n    margin-top: 1rem;\n    padding: 0.3rem 0.85rem;\n    border-radius: 999px;\n    background: color-mix(in srgb, var(--color-teal) 12%, transparent);\n    color: var(--color-teal);\n    font-family: var(--font-heading);\n    font-size: 0.82rem;\n    font-weight: 700;\n    letter-spacing: 0.02em;\n  }\n}\n\n/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n   FOOTER\n\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */\n.footer-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n  padding-block: 1.25rem;\n  text-align: center;\n\n  p {\n    color: var(--color-muted);\n    font-size: 0.95rem;\n    font-weight: 600;\n  }\n}\n\n.footer-credit {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.35rem;\n  flex-wrap: wrap;\n}\n\n.angular-mark {\n  display: inline-flex;\n  width: 1.45rem;\n  height: 1.55rem;\n\n  svg {\n    width: 100%;\n    height: 100%;\n    fill: currentColor;\n  }\n}\n\n.footer-links {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1.25rem;\n  flex-wrap: wrap;\n\n  a {\n    color: var(--color-ink);\n    font-family: var(--font-heading);\n    font-size: 1rem;\n    font-weight: 750;\n    text-decoration: none;\n    transition: color 0.2s ease, transform 0.2s ease;\n\n    &:hover {\n      color: var(--color-orange);\n      transform: translateY(-2px);\n    }\n  }\n\n  @media (max-width: 640px) {\n    gap: 0.9rem 1.15rem;\n  }\n}\n"] }]
    }], null, { onWindowScroll: [{
            type: HostListener,
            args: ['window:scroll']
        }], onWindowResize: [{
            type: HostListener,
            args: ['window:resize']
        }], onMouseMove: [{
            type: HostListener,
            args: ['window:mousemove', ['$event']]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 40 }); })();
