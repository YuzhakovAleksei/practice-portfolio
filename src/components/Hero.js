export class Hero {
    constructor(selector) {
        this.element = document.querySelector(selector);
    }
    
    init() {
        if (!this.element) return;
        console.log('✅ Hero initialized');

        // Добавляем новое сообщение
        const message = document.createElement('p');
        message.textContent = 'Этот сайт создан для практики GitHub!';
        message.style.marginTop = '1rem';
        message.style.opacity = '0.8';
        this.element.appendChild(message);
    }
}