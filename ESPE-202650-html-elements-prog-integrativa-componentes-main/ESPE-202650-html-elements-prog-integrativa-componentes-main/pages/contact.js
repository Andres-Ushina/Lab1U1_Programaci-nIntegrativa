class MiContact extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
            <style>
                * {
                    box-sizing: border-box;
                    font-family: 'Segoe UI', sans-serif;
                }

                .container {
                    padding: 40px 20px;
                    text-align: center;
                }

                h2 {
                    font-size: 2rem;
                    margin-bottom: 10px;
                    color: #333;
                }

                .subtitle {
                    margin-bottom: 30px;
                    color: #666;
                }

                .cards {
                    display: flex;
                    justify-content: center;
                    gap: 150px;
                    flex-wrap: wrap;
                }

                .card {
                    background: #e9ecef;
                    padding: 30px 20px;
                    width: 250px;
                    border-radius: 10px;
                    text-align: center;
                    position: relative;
                    transition: 0.3s;
                }

                .card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                }

                .icon {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: #2c6cb0;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                    margin: -50px auto 10px;
                    box-shadow: 0 5px 10px rgba(0,0,0,0.2);
                }

                h3 {
                    margin: 10px 0;
                    color: #333;
                }

                p {
                    font-size: 0.9rem;
                    color: #555;
                    margin-bottom: 15px;
                }

                button {
                    padding: 8px 15px;
                    border: none;
                    border-radius: 5px;
                    background: #2c6cb0;
                    color: white;
                    cursor: pointer;
                    font-size: 0.9rem;
                }

                button:hover {
                    background: #1a4f85;
                }

                @media (max-width: 600px) {
                    .cards {
                        flex-direction: column;
                        align-items: center;
                    }
                }
            </style>

            <div class="container">
                <h2>Contáctanos</h2>
                <p class="subtitle">Estamos aquí para ayudarte</p>

                <div class="cards">

                    <div class="card">
                        <div class="icon">📞</div>
                        <h3>Llámanos</h3>
                        <p>+593 99 123 4567</p>
                        <button id="call">Llamar</button>
                    </div>

                    <div class="card">
                        <div class="icon">💬</div>
                        <h3>Chat en vivo</h3>
                        <p>Disponible de 9:00 a 18:00</p>
                        <button id="chat">Iniciar chat</button>
                    </div>

                    <div class="card">
                        <div class="icon">✉️</div>
                        <h3>Enviar mensaje</h3>
                        <p>Te respondemos en menos de 24h</p>
                        <button id="msg">Escribir</button>
                    </div>

                </div>
            </div>
        `;
    }
}

customElements.define("mi-contact", MiContact);