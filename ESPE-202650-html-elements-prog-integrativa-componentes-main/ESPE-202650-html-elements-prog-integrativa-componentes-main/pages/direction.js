class MiDirection extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    static get observedAttributes(){
        return ["direccion"];
    }

    connectedCallback(){
        this.render();
    }

    attributeChangedCallback(){
        this.render();
    }

    render(){
        const direccion = this.getAttribute("direccion") || "Guayaquil, Ecuador";

        this.shadowRoot.innerHTML = `
            <style>
                * {
                    box-sizing: border-box;
                    font-family: 'Segoe UI', sans-serif;
                }

                .container {
                    background: #ffffff;
                    border-radius: 15px;
                    padding: 20px;
                    height: 100%;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                    text-align: center;
                    transition: transform 0.3s ease;
                }

                .container:hover {
                    transform: translateY(-5px);
                }

                h2 {
                    margin-bottom: 10px;
                    color: #333;
                }

                .icon {
                    font-size: 40px;
                    margin-bottom: 10px;
                }

                .direccion {
                    font-size: 1rem;
                    color: #555;
                    margin-bottom: 15px;
                }

                button {
                    padding: 10px 20px;
                    border: none;
                    border-radius: 20px;
                    background: #667eea;
                    color: white;
                    cursor: pointer;
                    transition: 0.3s;
                }

                button:hover {
                    background: #5a67d8;
                    transform: scale(1.05);
                }

                iframe {
                    margin-top: 15px;
                    border: none;
                    border-radius: 10px;
                    width: 100%;
                    height: 300px;
                }
            </style>

            <div class="container">
                <div class="icon">📍</div>
                <h2>Ubicación</h2>
                <div class="direccion">${direccion}</div>

                <button id="verMapa">Ver en mapa</button>

                <iframe 
                    src="https://maps.google.com/maps?q=${encodeURIComponent(direccion)}&output=embed">
                </iframe>
            </div>
        `;

        this.shadowRoot.querySelector("#verMapa")
            .addEventListener("click", () => {
                window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`, "_blank");
            });
    }
}

customElements.define("mi-direction", MiDirection);