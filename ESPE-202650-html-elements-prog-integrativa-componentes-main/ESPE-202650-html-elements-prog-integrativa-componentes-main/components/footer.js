class MiFooter extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: #000;
                    color: white;
                    text-align: center;
                    padding: 15px;
                    margin-top:15px
                }
            </style>
            <footer>
                <p>
                    Todos los derechos reservados - ESPE 2026
                </p>
            </footer>
        `;
    }
}

customElements.define("mi-footer",MiFooter);