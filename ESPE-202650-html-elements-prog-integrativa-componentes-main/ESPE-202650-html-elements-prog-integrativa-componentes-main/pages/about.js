class MiAbout extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
        <style>
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', sans-serif;
            }

            .container {
                padding: 40px 20px;
                text-align: center;
                animation: fadeIn 0.8s ease-in-out;
            }

            h2 {
                font-size: 2.5rem;
                margin-bottom: 10px;
                color: #333;
            }

            .subtitle {
                margin-bottom: 30px;
                color: #555;
                font-size: 1.1rem;
            }

            .content {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 20px;
            }

            .card {
                background: white;
                padding: 20px;
                border-radius: 15px;
                width: 280px;
                box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                text-align: left;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }

            .card:hover {
                transform: translateY(-8px);
                box-shadow: 0 15px 30px rgba(0,0,0,0.15);
            }

            .card h3 {
                margin-bottom: 10px;
                color: #667eea;
            }

            .card p {
                font-size: 0.95rem;
                color: #444;
                line-height: 1.5;
            }

            .icon {
                font-size: 30px;
                margin-bottom: 10px;
            }

           

            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(15px); }
                to { opacity: 1; transform: translateY(0); }
            }

            @media (max-width: 600px) {
                h2 {
                    font-size: 2rem;
                }

                .card {
                    width: 100%;
                }
            }
        </style>

        <div class="container">
            <h2>Acerca de Nosotros</h2>
            <p class="subtitle">
                Pasión por la fotografía y el arte visual 📸
            </p>

            <div class="content">

                <div class="card">
                    <div class="icon">👋</div>
                    <h3>Quiénes somos</h3>
                    <p>
                        Somos un equipo apasionado por la fotografía que busca capturar 
                        momentos únicos y compartirlos con el mundo.
                    </p>
                </div>

                <div class="card">
                    <div class="icon">🎯</div>
                    <h3>Nuestra misión</h3>
                    <p>
                        Compartir la belleza del mundo a través de imágenes que transmitan 
                        emociones y cuenten historias.
                    </p>
                </div>

                <div class="card">
                    <div class="icon">🖼️</div>
                    <h3>Contenido</h3>
                    <p>
                        Encontrarás paisajes, retratos y escenas únicas cuidadosamente 
                        seleccionadas para inspirarte.
                    </p>
                </div>

                <div class="card">
                    <div class="icon">🌍</div>
                    <h3>Colaboraciones</h3>
                    <p>
                        Trabajamos con fotógrafos de todo el mundo para ofrecer diversidad 
                        de estilos y perspectivas.
                    </p>
                </div>

                <div class="card">
                    <div class="icon">💡</div>
                    <h3>Comunidad</h3>
                    <p>
                        Queremos crear un espacio donde puedas inspirarte, aprender 
                        y compartir tu pasión por la fotografía.
                    </p>
                </div>

            </div>
        </div>
        `;
    }
}

customElements.define('mi-about', MiAbout);