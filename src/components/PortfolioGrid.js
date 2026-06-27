import works from '../data/works.json';

export class PortfolioGrid {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.data = works;
    }
    
    init() {
        if (!this.container) return;
        this.render();
        this.attachEvents();
    }
    
    render() {
        this.container.innerHTML = this.data.map(item => `
            <div class="portfolio-item" data-id="${item.id}">
                <img src="${item.img}" alt="${item.title}" loading="lazy">
                <div class="portfolio-info">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>
            </div>
        `).join('');
    }
    
    attachEvents() {
        this.container.querySelectorAll('.portfolio-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = parseInt(item.dataset.id);
                const work = this.data.find(w => w.id === id);
                if (work) {
                    alert(`Вы выбрали: ${work.title}\n${work.desc}`);
                }
            });
        });
    }
}