/**
 * 🎂 Pizarra Colaborativa de Cumpleaños para Nicole (万若宁)
 * Aplicación de dibujo colaborativo en tiempo real usando PeerJS
 */

class CollaborativeWhiteboard {
    constructor() {
        // Estado de la aplicación
        this.peer = null;
        this.connections = [];
        this.isHost = false;
        this.roomId = null;
        this.userId = this.generateUserId();
        this.userName = `Usuario_${Math.floor(Math.random() * 1000)}`;
        
        // Estado del dibujo
        this.currentTool = 'brush';
        this.currentColor = '#ff6b6b';
        this.brushSize = 5;
        this.isDrawing = false;
        this.lastX = 0;
        this.lastY = 0;
        
        // Elementos del DOM
        this.canvas = null;
        this.ctx = null;
        this.canvasContainer = null;
        
        // Historial de trazos (para sincronización)
        this.strokes = [];
        this.textElements = [];
        
        // Inicializar
        this.init();
    }
    
    /**
     * Genera un ID único para el usuario
     */
    generateUserId() {
        return 'user_' + Math.random().toString(36).substr(2, 9);
    }
    
    /**
     * Inicializa la aplicación
     */
    init() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    /**
     * Configura event listeners y referencias
     */
    setup() {
        // Referencias al DOM
        this.canvas = document.getElementById('main-canvas');
        this.canvasContainer = document.querySelector('.canvas-container');
        this.ctx = this.canvas.getContext('2d');
        
        // Pantallas
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.canvasScreen = document.getElementById('canvas-screen');
        
        // Botones de navegación
        document.getElementById('create-room-btn').addEventListener('click', () => this.createRoom());
        document.getElementById('join-room-btn').addEventListener('click', () => this.joinRoom());
        document.getElementById('leave-room-btn').addEventListener('click', () => this.leaveRoom());
        document.getElementById('copy-room-id').addEventListener('click', () => this.copyRoomId());
        
        // Herramientas
        document.querySelectorAll('.tool-btn[data-tool]').forEach(btn => {
            btn.addEventListener('click', (e) => this.setTool(e.currentTarget.dataset.tool));
        });
        
        // Colores
        document.getElementById('color-picker').addEventListener('input', (e) => {
            this.setColor(e.target.value);
        });
        
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const color = e.target.dataset.color;
                this.setColor(color);
                document.getElementById('color-picker').value = color;
            });
        });
        
        // Grosor del pincel
        const brushSizeSlider = document.getElementById('brush-size');
        const brushSizeValue = document.getElementById('brush-size-value');
        brushSizeSlider.addEventListener('input', (e) => {
            this.brushSize = parseInt(e.target.value);
            brushSizeValue.textContent = this.brushSize;
        });
        
        // Texto
        document.getElementById('add-text-btn').addEventListener('click', () => this.showTextModal());
        document.getElementById('cancel-text-btn').addEventListener('click', () => this.hideTextModal());
        document.getElementById('confirm-text-btn').addEventListener('click', () => this.addText());
        
        // Limpiar canvas
        document.getElementById('clear-canvas-btn').addEventListener('click', () => this.clearCanvas());
        
        // Modal de texto
        this.textModal = document.getElementById('text-modal');
        this.textInput = document.getElementById('text-input');
        
        // Configurar canvas
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // Eventos del canvas
        this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        this.canvas.addEventListener('mousemove', (e) => this.draw(e));
        this.canvas.addEventListener('mouseup', () => this.stopDrawing());
        this.canvas.addEventListener('mouseout', () => this.stopDrawing());
        
        // Soporte táctil
        this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e));
        this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e));
        this.canvas.addEventListener('touchend', () => this.stopDrawing());
        
        // Notificación inicial
        this.showNotification('¡Bienvenido! Crea o únete a una sala para empezar 🎨', 'info');
    }
    
    /**
     * Ajusta el tamaño del canvas
     */
    resizeCanvas() {
        if (!this.canvas || !this.canvasContainer) return;
        
        const rect = this.canvasContainer.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        
        // Restaurar trazos después de redimensionar
        this.redrawAll();
    }
    
    /**
     * Crea una nueva sala
     */
    async createRoom() {
        try {
            this.showNotification('Creando pizarra de cumpleaños...', 'info');
            
            // Generar ID de sala único
            this.roomId = `cumple-nicole-${Date.now().toString(36)}`;
            this.isHost = true;
            
            // Inicializar PeerJS
            this.peer = new Peer(this.roomId, {
                debug: 2
            });
            
            this.peer.on('open', (id) => {
                this.showNotification('¡Pizarra creada! Comparte el ID con tus amigos 🎉', 'success');
                this.showCanvasScreen();
                this.setupHostConnections();
            });
            
            this.peer.on('error', (err) => {
                console.error('PeerJS Error:', err);
                this.showNotification('Error al crear la sala. Intenta de nuevo.', 'error');
            });
            
        } catch (error) {
            console.error('Error creating room:', error);
            this.showNotification('Error al crear la sala.', 'error');
        }
    }
    
    /**
     * Se une a una sala existente
     */
    joinRoom() {
        const roomIdInput = document.getElementById('room-id-input');
        const roomId = roomIdInput.value.trim();
        
        if (!roomId) {
            this.showNotification('Por favor ingresa un ID de sala', 'error');
            return;
        }
        
        try {
            this.showNotification('Conectando a la pizarra...', 'info');
            
            this.roomId = roomId;
            this.isHost = false;
            
            // Inicializar PeerJS con ID aleatorio
            this.peer = new Peer({
                debug: 2
            });
            
            this.peer.on('open', (id) => {
                this.userId = id;
                this.connectToHost(roomId);
            });
            
            this.peer.on('error', (err) => {
                console.error('PeerJS Error:', err);
                this.showNotification('Error al conectar. Verifica el ID de la sala.', 'error');
            });
            
        } catch (error) {
            console.error('Error joining room:', error);
            this.showNotification('Error al unirse a la sala.', 'error');
        }
    }
    
    /**
     * Configura las conexiones como host
     */
    setupHostConnections() {
        this.peer.on('connection', (conn) => {
            this.handleConnection(conn);
        });
        
        this.showCanvasScreen();
        document.getElementById('room-id-display').textContent = `ID: ${this.roomId}`;
    }
    
    /**
     * Se conecta al host de la sala
     */
    connectToHost(roomId) {
        const conn = this.peer.connect(roomId, {
            metadata: { userId: this.userId, userName: this.userName }
        });
        
        conn.on('open', () => {
            this.showNotification('¡Conectado a la pizarra! 🎨', 'success');
            this.showCanvasScreen();
            this.handleConnection(conn);
        });
        
        conn.on('error', (err) => {
            console.error('Connection error:', err);
            this.showNotification('No se pudo conectar a la sala. Verifica el ID.', 'error');
        });
    }
    
    /**
     * Maneja una conexión entrante o saliente
     */
    handleConnection(conn) {
        this.connections.push(conn);
        this.updateUserCount();
        
        // Enviar estado actual al nuevo usuario
        if (this.isHost && this.strokes.length > 0) {
            conn.send({
                type: 'sync',
                strokes: this.strokes,
                texts: this.textElements
            });
        }
        
        // Escuchar mensajes
        conn.on('data', (data) => {
            this.handleMessage(data, conn);
        });
        
        // Manejar cierre de conexión
        conn.on('close', () => {
            this.connections = this.connections.filter(c => c !== conn);
            this.updateUserCount();
            this.showNotification('Un usuario se ha desconectado', 'info');
        });
    }
    
    /**
     * Maneja los mensajes recibidos
     */
    handleMessage(data, conn) {
        switch (data.type) {
            case 'stroke':
                this.drawStroke(data.stroke, false);
                if (this.isHost) {
                    this.strokes.push(data.stroke);
                    this.broadcast(data, conn);
                }
                break;
                
            case 'stroke-end':
                if (this.isHost) {
                    this.broadcast(data, conn);
                }
                break;
                
            case 'text':
                this.addTextElement(data.text, false);
                if (this.isHost) {
                    this.textElements.push(data.text);
                    this.broadcast(data, conn);
                }
                break;
                
            case 'clear':
                this.clearCanvas(false);
                if (this.isHost) {
                    this.strokes = [];
                    this.textElements = [];
                    this.broadcast(data, conn);
                }
                break;
                
            case 'sync':
                // Sincronizar estado inicial
                this.strokes = data.strokes || [];
                this.textElements = data.texts || [];
                this.redrawAll();
                break;
                
            case 'cursor':
                this.updateRemoteCursor(conn.peer, data.x, data.y);
                break;
        }
    }
    
    /**
     * Transmite un mensaje a todos menos al remitente
     */
    broadcast(data, excludeConn) {
        this.connections.forEach(conn => {
            if (conn !== excludeConn && conn.open) {
                conn.send(data);
            }
        });
    }
    
    /**
     * Inicia el dibujo
     */
    startDrawing(e) {
        this.isDrawing = true;
        const { x, y } = this.getCanvasCoordinates(e);
        this.lastX = x;
        this.lastY = y;
        
        // Dibujar un punto si es clic rápido
        if (this.currentTool === 'pen' || this.currentTool === 'brush') {
            this.ctx.beginPath();
            this.ctx.arc(x, y, this.brushSize / 2, 0, Math.PI * 2);
            this.ctx.fillStyle = this.currentColor;
            this.ctx.fill();
        }
    }
    
    /**
     * Dibuja mientras se mueve el mouse
     */
    draw(e) {
        if (!this.isDrawing) return;
        
        const { x, y } = this.getCanvasCoordinates(e);
        
        // Enviar posición del cursor
        this.sendCursorPosition(x, y);
        
        if (this.currentTool === 'eraser') {
            this.ctx.clearRect(
                x - this.brushSize / 2,
                y - this.brushSize / 2,
                this.brushSize,
                this.brushSize
            );
        } else {
            this.ctx.beginPath();
            this.ctx.moveTo(this.lastX, this.lastY);
            this.ctx.lineTo(x, y);
            this.ctx.strokeStyle = this.currentColor;
            this.ctx.lineWidth = this.brushSize;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            this.ctx.stroke();
            
            // Guardar trazo para sincronización
            const stroke = {
                x1: this.lastX,
                y1: this.lastY,
                x2: x,
                y2: y,
                color: this.currentColor,
                size: this.brushSize,
                tool: this.currentTool,
                timestamp: Date.now()
            };
            
            // Enviar a otros usuarios
            this.sendStroke(stroke);
        }
        
        this.lastX = x;
        this.lastY = y;
    }
    
    /**
     * Detiene el dibujo
     */
    stopDrawing() {
        if (this.isDrawing) {
            this.isDrawing = false;
            
            // Notificar fin del trazo
            this.connections.forEach(conn => {
                if (conn.open) {
                    conn.send({ type: 'stroke-end' });
                }
            });
        }
    }
    
    /**
     * Maneja toque en pantalla táctil
     */
    handleTouchStart(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousedown', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        this.startDrawing(mouseEvent);
    }
    
    /**
     * Maneja movimiento táctil
     */
    handleTouchMove(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousemove', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        this.draw(mouseEvent);
    }
    
    /**
     * Obtiene coordenadas del canvas
     */
    getCanvasCoordinates(e) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
    
    /**
     * Dibuja un trazo
     */
    drawStroke(stroke, shouldSave = true) {
        if (stroke.tool === 'eraser') {
            this.ctx.clearRect(
                stroke.x1,
                stroke.y1,
                stroke.size,
                stroke.size
            );
        } else {
            this.ctx.beginPath();
            this.ctx.moveTo(stroke.x1, stroke.y1);
            this.ctx.lineTo(stroke.x2, stroke.y2);
            this.ctx.strokeStyle = stroke.color;
            this.ctx.lineWidth = stroke.size;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            this.ctx.stroke();
        }
        
        if (shouldSave && this.isHost) {
            this.strokes.push(stroke);
        }
    }
    
    /**
     * Envía un trazo a otros usuarios
     */
    sendStroke(stroke) {
        this.connections.forEach(conn => {
            if (conn.open) {
                conn.send({ type: 'stroke', stroke });
            }
        });
    }
    
    /**
     * Envía posición del cursor
     */
    sendCursorPosition(x, y) {
        this.connections.forEach(conn => {
            if (conn.open) {
                conn.send({ 
                    type: 'cursor', 
                    x, 
                    y,
                    userId: this.userId 
                });
            }
        });
    }
    
    /**
     * Actualiza cursor remoto
     */
    updateRemoteCursor(userId, x, y) {
        let cursor = document.getElementById(`cursor-${userId}`);
        
        if (!cursor) {
            cursor = document.createElement('div');
            cursor.id = `cursor-${userId}`;
            cursor.className = 'remote-cursor';
            cursor.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.64808 2.62173C6.06131 1.08515 8.21966 1.05677 8.6748 2.58295L13.5848 19.0826C13.9104 20.176 12.6369 21.1295 11.7093 20.4389L8.5 18.0489L5.68231 21.6153C4.92191 22.5779 3.41656 21.9153 3.5594 20.7153L5.64808 2.62173Z" 
                          fill="${this.currentColor}"/>
                </svg>
                <span class="cursor-label">${this.userName}</span>
            `;
            document.getElementById('cursors-container').appendChild(cursor);
        }
        
        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;
    }
    
    /**
     * Establece la herramienta actual
     */
    setTool(tool) {
        this.currentTool = tool;
        
        // Actualizar UI
        document.querySelectorAll('.tool-btn[data-tool]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tool === tool);
        });
        
        // Cambiar cursor del canvas
        this.canvas.style.cursor = tool === 'eraser' ? 'cell' : 'crosshair';
        
        this.showNotification(`Herramienta: ${this.getToolName(tool)}`, 'info');
    }
    
    /**
     * Obtiene el nombre de la herramienta
     */
    getToolName(tool) {
        const names = {
            'brush': 'Pincel',
            'pen': 'Lápiz',
            'eraser': 'Borrador'
        };
        return names[tool] || tool;
    }
    
    /**
     * Establece el color actual
     */
    setColor(color) {
        this.currentColor = color;
        document.getElementById('color-preview').style.background = color;
        
        // Actualizar UI de colores predefinidos
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.color === color);
        });
    }
    
    /**
     * Muestra el modal de texto
     */
    showTextModal() {
        this.textModal.classList.remove('hidden');
        this.textInput.focus();
    }
    
    /**
     * Oculta el modal de texto
     */
    hideTextModal() {
        this.textModal.classList.add('hidden');
        this.textInput.value = '';
    }
    
    /**
     * Agrega texto al canvas
     */
    addText() {
        const text = this.textInput.value.trim();
        if (!text) {
            this.showNotification('Escribe un mensaje primero', 'error');
            return;
        }
        
        const textElement = {
            id: Date.now(),
            text: text,
            x: Math.random() * (this.canvas.width - 200),
            y: Math.random() * (this.canvas.height - 100),
            color: this.currentColor,
            userId: this.userId
        };
        
        this.addTextElement(textElement);
        
        // Enviar a otros usuarios
        this.connections.forEach(conn => {
            if (conn.open) {
                conn.send({ type: 'text', text: textElement });
            }
        });
        
        this.hideTextModal();
        this.showNotification('¡Mensaje agregado! 📝', 'success');
    }
    
    /**
     * Agrega un elemento de texto al canvas
     */
    addTextElement(textElement, isLocal = true) {
        const textDiv = document.createElement('div');
        textDiv.className = 'canvas-text';
        textDiv.id = `text-${textElement.id}`;
        textDiv.style.left = `${textElement.x}px`;
        textDiv.style.top = `${textElement.y}px`;
        textDiv.style.borderColor = textElement.color;
        textDiv.innerHTML = `
            ${textElement.text}
            ${isLocal ? '<button class="delete-btn" onclick="app.deleteText(' + textElement.id + ')">×</button>' : ''}
        `;
        
        // Hacer arrastrable
        this.makeDraggable(textDiv);
        
        this.canvasContainer.appendChild(textDiv);
        
        if (isLocal && this.isHost) {
            this.textElements.push(textElement);
        }
    }
    
    /**
     * Elimina un elemento de texto
     */
    deleteText(textId) {
        const textDiv = document.getElementById(`text-${textId}`);
        if (textDiv) {
            textDiv.remove();
            
            // Eliminar del array y notificar
            this.textElements = this.textElements.filter(t => t.id !== textId);
            
            this.connections.forEach(conn => {
                if (conn.open) {
                    conn.send({ 
                        type: 'text-delete', 
                        textId 
                    });
                }
            });
        }
    }
    
    /**
     * Hace arrastrable un elemento
     */
    makeDraggable(element) {
        let isDragging = false;
        let startX, startY, initialX, initialY;
        
        element.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('delete-btn')) return;
            
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            initialX = element.offsetLeft;
            initialY = element.offsetTop;
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            element.style.left = `${initialX + dx}px`;
            element.style.top = `${initialY + dy}px`;
        });
        
        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                
                // Actualizar posición en el array
                const textElement = this.textElements.find(
                    t => t.id === parseInt(element.id.split('-')[1])
                );
                if (textElement) {
                    textElement.x = element.offsetLeft;
                    textElement.y = element.offsetTop;
                }
            }
        });
    }
    
    /**
     * Limpia el canvas
     */
    clearCanvas(shouldBroadcast = true) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.strokes = [];
        
        // Eliminar elementos de texto
        document.querySelectorAll('.canvas-text').forEach(el => el.remove());
        this.textElements = [];
        
        if (shouldBroadcast) {
            this.connections.forEach(conn => {
                if (conn.open) {
                    conn.send({ type: 'clear' });
                }
            });
            this.showNotification('Pizarra limpiada 🗑️', 'info');
        }
    }
    
    /**
     * Redibuja todos los trazos
     */
    redrawAll() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Redibujar trazos
        this.strokes.forEach(stroke => {
            this.drawStroke(stroke, false);
        });
        
        // Redibujar textos
        document.querySelectorAll('.canvas-text').forEach(el => el.remove());
        this.textElements.forEach(textElement => {
            this.addTextElement(textElement, false);
        });
    }
    
    /**
     * Muestra la pantalla del canvas
     */
    showCanvasScreen() {
        this.welcomeScreen.classList.remove('active');
        this.canvasScreen.classList.add('active');
        this.resizeCanvas();
    }
    
    /**
     * Sale de la sala actual
     */
    leaveRoom() {
        if (confirm('¿Seguro que quieres salir? Perderás tu progreso.')) {
            // Cerrar conexiones
            this.connections.forEach(conn => conn.close());
            this.connections = [];
            
            // Cerrar peer
            if (this.peer) {
                this.peer.destroy();
                this.peer = null;
            }
            
            // Limpiar canvas
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.strokes = [];
            this.textElements = [];
            
            // Volver a bienvenida
            this.canvasScreen.classList.remove('active');
            this.welcomeScreen.classList.add('active');
            
            this.roomId = null;
            this.isHost = false;
            
            this.showNotification('Has salido de la sala', 'info');
        }
    }
    
    /**
     * Copia el ID de la sala al portapapeles
     */
    async copyRoomId() {
        if (!this.roomId) return;
        
        try {
            await navigator.clipboard.writeText(this.roomId);
            this.showNotification('ID copiado al portapapeles 📋', 'success');
        } catch (err) {
            this.showNotification('Error al copiar', 'error');
        }
    }
    
    /**
     * Actualiza el contador de usuarios
     */
    updateUserCount() {
        const count = this.connections.length + 1;
        document.getElementById('users-online').textContent = `👤 ${count}`;
    }
    
    /**
     * Muestra una notificación
     */
    showNotification(message, type = 'info') {
        const container = document.getElementById('notification-container');
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        container.appendChild(notification);
        
        // Auto-eliminar después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Iniciar aplicación
const app = new CollaborativeWhiteboard();
