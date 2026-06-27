export class Hero {
    constructor(selector) {
        this.element = document.querySelector(selector);
    }
    
    init() {
        if (!this.element) return;
        console.log('✅ Hero initialized');
    }
}