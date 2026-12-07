# 🎂 Pizarra Colaborativa de Cumpleaños para Nicole

¡Una pizarra virtual colaborativa para celebrar el cumpleaños de **Nicole Rossana Vargas Caero** (万若宁)!

## ✨ Características

- 🎨 **Dibujo colaborativo en tiempo real** - Múltiples usuarios pueden dibujar simultáneamente
- 💬 **Mensajes de texto** - Agrega post-its virtuales con mensajes personalizados
- 🖍️ **Herramientas variadas** - Pincel, lápiz, borrador
- 🎨 **Selector de colores** - 8 colores predefinidos + selector personalizado
- 📱 **Responsive** - Funciona en desktop y tablets
- 🔄 **Sincronización P2P** - Sin servidor central, usa WebRTC con PeerJS
- 💾 **Persistencia automática** - Los trazos se guardan en la sesión

## 🚀 Cómo usar

### Opción 1: Crear una nueva pizarra

1. Abre la aplicación en GitHub Pages
2. Haz clic en **"Crear Pizarra de Cumpleaños"**
3. Comparte el **ID de la sala** con tus amigos
4. ¡Empiecen a dibujar y dejar mensajes!

### Opción 2: Unirse a una pizarra existente

1. Abre la aplicación en GitHub Pages
2. Ingresa el **ID de la sala** que te compartieron
3. Haz clic en **"Unirme"**
4. ¡Empieza a crear tu mensaje!

## 🛠️ Tecnologías

- **Vanilla JavaScript** - Sin frameworks, puro JS
- **HTML5 Canvas** - Para el dibujo
- **PeerJS** - Conexiones P2P en tiempo real
- **CSS3** - Estilos modernos y responsive

## 📦 Estructura del proyecto

```
cumpleNi/
├── index.html          # Página principal
├── styles.css          # Estilos
├── app.js              # Lógica de la aplicación
├── README.md           # Este archivo
└── .github/
    └── workflows/
        └── pages.yml   # Deploy a GitHub Pages
```

## 🌐 Deploy en GitHub Pages

La aplicación se despliega automáticamente con GitHub Actions. Una vez configurado:

1. Ve a **Settings > Pages** en tu repositorio
2. El origen debe ser **GitHub Actions**
3. Tu URL será: `https://tu-usuario.github.io/cumpleNi/`

## 🎮 Instrucciones de uso

### Herramientas de dibujo

- **🖌️ Pincel** - Dibuja trazos suaves
- **✏️ Lápiz** - Dibuja líneas más definidas
- **🧽 Borrador** - Borra partes del dibujo

### Agregar mensajes

1. Haz clic en **"📝 Texto"**
2. Escribe tu mensaje de cumpleaños
3. Haz clic en **"Agregar"**
4. Arrastra el mensaje a la posición deseada

### Colores

- Usa los **colores predefinidos** en la toolbar
- O haz clic en el **selector de color** para elegir cualquiera

### Grosor del pincel

- Ajusta el slider para cambiar el grosor (1-50)

## 🎉 Idea de uso para el cumpleaños

1. **Antes de la fiesta**: Crea la pizarra y comparte el ID con todos los invitados
2. **Durante la espera**: Todos pueden ir dejando mensajes mientras llegan
3. **Momento sorpresa**: Muéstrale la pizarra llena de mensajes a Nicole
4. **Después**: Guarda una captura de pantalla como recuerdo

## 💡 Tips

- El **ID de la sala** es único para cada sesión
- Si el creador de la sala sale, la sala se cierra
- Usa el botón **📋** para copiar el ID y compartirlo
- El botón **🗑️** limpia toda la pizarra (¡úsalo con cuidado!)

## 🔧 Configuración local (desarrollo)

Si quieres ejecutarlo localmente:

```bash
# Opción 1: Servidor simple de Python
python -m http.server 8000

# Opción 2: Servidor de Node.js
npx http-server

# Opción 3: Live Server en VS Code
```

Luego abre `http://localhost:8000` en tu navegador.

## 🐛 Solución de problemas

### "No se puede conectar a la sala"
- Verifica que el ID de la sala sea correcto
- Asegúrate de que el creador de la sala siga conectado
- Revisa tu conexión a internet

### "El dibujo no se sincroniza"
- PeerJS usa WebRTC, asegúrate de que tu navegador lo soporte
- Algunos firewalls pueden bloquear conexiones P2P

### "No se ve el cursor de otros usuarios"
- Los cursores remotos aparecen cuando otros usuarios están dibujando
- Cada usuario tiene un cursor de color diferente

## 📝 Licencia

Proyecto creado con ❤️ para el cumpleaños de Nicole.

## 🎂 ¡Feliz Cumpleaños, Nicole!

**万若宁** - ¡Que tengas un día increíble lleno de alegría y amor! 🎉🎂🎈

---

Hecho con **PeerJS** + **Vanilla JS** + **Mucho cariño** para 万若宁 ✨
