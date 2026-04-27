class GaleriaImagenes extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); }
  connectedCallback() {
    const imagenes = [
      { src: 'https://picsum.photos/id/1015/300/200', titulo: 'Montaña', descripcion: 'Paisaje natural de montaña' },
      { src: 'https://picsum.photos/id/1025/300/200', titulo: 'Perro', descripcion: 'Imagen de un perro' },
      { src: 'https://picsum.photos/id/1035/300/200', titulo: 'Bosque', descripcion: 'Naturaleza y árboles' },
      { src: 'https://picsum.photos/id/1043/300/200', titulo: 'Playa', descripcion: 'Vista relajante del mar' },
    ];
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; background:#f5f5f5; padding:20px; }
        .galeria { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:25px; }
      </style>
      <div class='galeria'>
        ${imagenes.map(img => `<mi-card src='${img.src}' titulo='${img.titulo}' descripcion='${img.descripcion}'></mi-card>`).join('')}
      </div>
    `;
  }
}
customElements.define('galeria-imagenes', GaleriaImagenes);
