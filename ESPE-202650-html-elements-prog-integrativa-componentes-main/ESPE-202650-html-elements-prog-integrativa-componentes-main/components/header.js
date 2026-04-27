class MiHeader extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
            <style>
                header {
                    background: #000;
                    color: white;
                    padding: 15px;
                    text-align: center;
                    margin:0;
                }
                h1{
                    margin-top:0;
                }
                a {
                    color: white;
                    margin: 0 10px;
                    text-decoration: none;
                    font-weight: bold;
                }
                nav a:hover {
                    text-decoration: underline;
                }
            </style>
            <header>
                <h1>Aplicación De Galería en construccón</h1>
                <nav>
                    <a href="#/">Inicio</a>
                    <a href="#/gallery">Galería</a>
                    <a href="#/direction">Dirección</a>
                    <a href="#/contact">Contacto</a>
                    <a href="#/about">Acerca de</a>
                </nav>
            </header>
        `;
    }
}

customElements.define("mi-header", MiHeader);