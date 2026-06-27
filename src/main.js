import './style.css';
import { Hero } from './components/Hero.js';
import { PortfolioGrid } from './components/PortfolioGrid.js';

function adjustHeroPadding() {
    const header = document.querySelector('.header');
    const main = document.querySelector('.main');
    if (header && main) {
        main.style.paddingTop = header.offsetHeight + 'px';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Тренировочный проект запущен!');

    adjustHeroPadding();
    
    const hero = new Hero('#hero');
    hero.init();
    
    const portfolio = new PortfolioGrid('portfolioGrid');
    portfolio.init();
});