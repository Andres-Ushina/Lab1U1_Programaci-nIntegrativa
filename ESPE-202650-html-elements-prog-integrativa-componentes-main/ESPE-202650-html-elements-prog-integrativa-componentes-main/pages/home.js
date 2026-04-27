class MiHome extends HTMLElement {
    constructor(){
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
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    color: black;
                    text-align: center;
                    padding: 20px;
                    animation: fadeIn 1s ease-in-out;
                }

                h1 {
                    font-size: 2.8rem;
                    margin-bottom: 10px;
                }

                .subtitle {
                    font-size: 1.2rem;
                    margin-bottom: 20px;
                    opacity: 0.9;
                }

                .image {
                    width: 200px;
                    height: 200px;
                    border-radius: 50%;
                    object-fit: cover;
                    margin-bottom: 1px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                    animation: float 3s infinite ease-in-out;
                }

                .features {
                    display: flex;
                    gap: 20px;
                    margin: 30px 0;
                    flex-wrap: wrap;
                    justify-content: center;
                }

                .card {
                    border: 1px solid;
                    background: rgba(255,255,255,0.15);
                    padding: 20px;
                    border-radius: 15px;
                    width: 220px;
                    backdrop-filter: blur(10px);
                    transition: transform 0.3s;
                }

                .card:hover {
                    transform: translateY(-5px);
                }

                .card h3 {
                    margin-bottom: 10px;
                }

                .card p {
                    font-size: 0.9rem;
                }

               

                footer {
                    margin-top: 40px;
                    font-size: 0.8rem;
                    opacity: 0.7;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }

                @media (max-width: 600px) {
                    h1 {
                        font-size: 2rem;
                    }

                    .features {
                        flex-direction: column;
                        align-items: center;
                    }
                }
            </style>

            <div class="container">
                <h1>Bienvenido </h1>
                <p class="subtitle">
                    Descubre momentos únicos de mascotas y personas alrededor del mundo
                </p>

                <img class="image" 
                     src="./img/mascotas.jpg" 
                     alt="Mascota">

                <div class="features">
                    <div class="card">
                        <h3>📸 Galería</h3>
                        <p>Explora fotos increíbles de mascotas compartidas por usuarios.</p>
                    </div>

                    <div class="card">
                        <h3>❤️ Favoritos</h3>
                        <p>Guarda tus imágenes favoritas para verlas luego.</p>
                    </div>

                    <div class="card">
                        <h3>⬆️ Comparte</h3>
                        <p>Sube tus propias fotos y compártelas con la comunidad.</p>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define("mi-home", MiHome);