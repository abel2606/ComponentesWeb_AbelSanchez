class ProfileCard extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const template = document.createElement('template');

        template.innerHTML = `
        <link rel="stylesheet" href="styles.css">
            <div class="profile-card">
                <h3>${this.getAttribute('username')}</h3>
                <img src="${this.getAttribute('profile-image')}" alt="${this.getAttribute('username')}s profile image" class="img-profile">
                <h5>${this.getAttribute('description')}</h5>
                <button class="btn">${this.getAttribute('following') === 'true'? 'Dejar de Seguir': 'Seguir'}</button>
            </div>
        `
        shadow.appendChild(template.content.cloneNode(true));

        const button = shadow.querySelector('button');
        button.addEventListener('click', ()=>{
            if(button.textContent === 'Seguir'){
                button.textContent = 'Dejar de seguir';
            }
            else{
                button.textContent = 'Seguir';
            }
        })
    }
}

//siempre con guiones, no reconoce camelCase, siempre tratar de hacerlo compuesto ""
customElements.define('profile-card', ProfileCard)