/**
 * animations.js — Uni-Ball Design System
 * ─────────────────────────────────────────
 * Scroll-reveal, ripple effects, accordion, and
 * smooth page-transition utilities.
 *
 * Usage:
 *   <script src="path/to/animations.js" defer></script>
 *
 *   <!-- Reveal on scroll: -->
 *   <div class="reveal reveal--up">...</div>
 *   <div class="reveal reveal--up reveal--delay-2">...</div>
 *
 *   <!-- Stagger children: -->
 *   <ul class="stagger-parent">
 *     <li class="reveal reveal--up">...</li>
 *     <li class="reveal reveal--up">...</li>
 *   </ul>
 */

(function () {
    'use strict';

    /* ── 1. Scroll Reveal ─────────────────────────────────────── */
    function initScrollReveal() {
        const elements = document.querySelectorAll('.reveal');
        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        // Stop watching once revealed (one-shot animation)
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,        // Trigger when 12% of the element is visible
                rootMargin: '0px 0px -60px 0px', // Start slightly before reaching the viewport bottom
            }
        );

        elements.forEach((el) => observer.observe(el));
    }


    /* ── 2. Ripple Effect on Buttons ──────────────────────────── */
    function initRipple() {
        document.addEventListener('pointerdown', function (e) {
            const btn = e.target.closest('.btn');
            if (!btn || btn.disabled) return;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 1.5;
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
      `;

            btn.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        });
    }


    /* ── 3. Alert Dismissal ───────────────────────────────────── */
    function initAlertDismiss() {
        document.addEventListener('click', function (e) {
            const closeBtn = e.target.closest('.alert__close');
            if (!closeBtn) return;

            const alert = closeBtn.closest('.alert');
            if (!alert) return;

            alert.classList.add('is-dismissing');
            alert.addEventListener('transitionend', () => alert.remove(), { once: true });
        });
    }


    /* ── 4. FAQ Accordion ─────────────────────────────────────── */
    function initFAQ() {
        document.addEventListener('click', function (e) {
            const question = e.target.closest('.faq__question');
            if (!question) return;

            const item = question.closest('.faq__item');
            if (!item) return;

            const isOpen = item.classList.contains('faq__item--open');
            const answer = item.querySelector('.faq__answer');

            // Close all other items in the same FAQ list
            const list = item.closest('.faq__list');
            if (list) {
                list.querySelectorAll('.faq__item--open').forEach((openItem) => {
                    if (openItem !== item) {
                        openItem.classList.remove('faq__item--open');
                        const otherAnswer = openItem.querySelector('.faq__answer');
                        if (otherAnswer) otherAnswer.hidden = true;
                        openItem.querySelector('.faq__question')?.setAttribute('aria-expanded', 'false');
                    }
                });
            }

            // Toggle current item
            item.classList.toggle('faq__item--open', !isOpen);
            question.setAttribute('aria-expanded', String(!isOpen));
            if (answer) answer.hidden = isOpen;
        });
    }


    /* ── 5. Navbar Scroll Shadow ──────────────────────────────── */
    function initNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        function updateNavbar() {
            navbar.classList.toggle('navbar--scrolled', window.scrollY > 8);
        }

        updateNavbar(); // Set initial state
        window.addEventListener('scroll', updateNavbar, { passive: true });
    }


    /* ── 6. Tabs ──────────────────────────────────────────────── */
    function initTabs() {
        document.addEventListener('click', function (e) {
            const tab = e.target.closest('[role="tab"]');
            if (!tab) return;

            const tabList = tab.closest('[role="tablist"]');
            if (!tabList) return;

            // Deactivate all tabs in this list
            tabList.querySelectorAll('[role="tab"]').forEach((t) => {
                t.setAttribute('aria-selected', 'false');
                t.classList.remove('tabs__tab--active');
            });

            // Activate clicked tab
            tab.setAttribute('aria-selected', 'true');
            tab.classList.add('tabs__tab--active');

            // Show matching panel
            const panelId = tab.getAttribute('aria-controls');
            if (panelId) {
                document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
                    panel.hidden = panel.id !== panelId;
                });
            }
        });

        // Keyboard navigation for tabs
        document.addEventListener('keydown', function (e) {
            const tab = e.target.closest('[role="tab"]');
            if (!tab) return;

            const tabList = tab.closest('[role="tablist"]');
            const tabs = Array.from(tabList?.querySelectorAll('[role="tab"]') ?? []);
            const index = tabs.indexOf(tab);

            let next;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                next = tabs[(index + 1) % tabs.length];
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                next = tabs[(index - 1 + tabs.length) % tabs.length];
            } else if (e.key === 'Home') {
                next = tabs[0];
            } else if (e.key === 'End') {
                next = tabs[tabs.length - 1];
            }

            if (next) {
                e.preventDefault();
                next.click();
                next.focus();
            }
        });
    }


    /* ── 7. Modal ─────────────────────────────────────────────── */
    function initModals() {
        let lastFocused = null;

        // Open modal
        document.addEventListener('click', function (e) {
            const trigger = e.target.closest('[data-modal-open]');
            if (!trigger) return;

            const modalId = trigger.getAttribute('data-modal-open');
            const modal = document.getElementById(modalId);
            if (!modal) return;

            lastFocused = document.activeElement;
            modal.removeAttribute('hidden');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            // Focus first focusable element inside modal
            const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusable.length) focusable[0].focus();
        });

        // Close modal (via close button or backdrop)
        document.addEventListener('click', function (e) {
            const closeBtn = e.target.closest('[data-modal-close], .modal__close');
            const backdrop = e.target.matches('.modal-backdrop');
            if (!closeBtn && !backdrop) return;

            const backdrop_el = closeBtn ? closeBtn.closest('.modal-backdrop') : e.target;
            if (!backdrop_el) return;

            backdrop_el.classList.add('is-closing');
            backdrop_el.addEventListener('animationend', () => {
                backdrop_el.classList.remove('is-closing');
                backdrop_el.setAttribute('hidden', '');
                backdrop_el.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                if (lastFocused) lastFocused.focus();
            }, { once: true });
        });

        // Close on Escape
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            const openModal = document.querySelector('.modal-backdrop:not([hidden])');
            if (openModal) {
                const closeBtn = openModal.querySelector('.modal__close');
                if (closeBtn) closeBtn.click();
            }
        });
    }


    /* ── 8. Smooth Hash Scrolling ────────────────────────────── */
    function initSmoothScroll() {
        document.addEventListener('click', function (e) {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;

            const targetId = link.getAttribute('href').slice(1);
            if (!targetId) return;

            const target = document.getElementById(targetId);
            if (!target) return;

            e.preventDefault();
            const navbarHeight = document.querySelector('.navbar')?.offsetHeight ?? 0;
            const offset = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;

            window.scrollTo({ top: offset, behavior: 'smooth' });
        });
    }


    /* ── 9. Staggered number counter animation ───────────────── */
    function initCounters() {
        const counters = document.querySelectorAll('[data-count-to]');
        if (!counters.length) return;

        const counterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    counterObserver.unobserve(entry.target);

                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count-to'), 10);
                    const duration = parseInt(el.getAttribute('data-count-duration') ?? '1500', 10);
                    const start = performance.now();

                    function update(now) {
                        const progress = Math.min((now - start) / duration, 1);
                        // Ease-out cubic
                        const ease = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.floor(ease * target).toLocaleString();
                        if (progress < 1) requestAnimationFrame(update);
                        else el.textContent = target.toLocaleString();
                    }

                    requestAnimationFrame(update);
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((el) => counterObserver.observe(el));
    }


    /* ── Init all ─────────────────────────────────────────────── */
    function init() {
        // Respect reduced-motion preference — disable scroll reveals
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!prefersReduced) {
            initScrollReveal();
            initRipple();
            initCounters();
        } else {
            // Make all reveal elements immediately visible
            document.querySelectorAll('.reveal').forEach((el) => {
                el.classList.add('is-visible');
                el.style.opacity = '1';
            });
        }

        // Always init these (they handle their own reduced-motion logic)
        initAlertDismiss();
        initFAQ();
        initNavbarScroll();
        initTabs();
        initModals();
        initSmoothScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
