# 🚀 Guía de Deploy para GitHub Pages

## Paso 1: Inicializar el repositorio (si aún no lo has hecho)

Abre tu terminal en la carpeta del proyecto y ejecuta:

```bash
cd /Users/alejandrorollano/cumpleNi

# Inicializar git (si no existe)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "✨ Pizarra colaborativa para el cumpleaños de Nicole (万若宁)"
```

## Paso 2: Crear repositorio en GitHub

1. Ve a [github.com/new](https://github.com/new)
2. Nombre del repositorio: `cumpleNi`
3. Déjalo como **Público** (necesario para GitHub Pages gratuito)
4. **NO** lo inicialices con README (ya tenemos uno)
5. Haz clic en **"Create repository"**

## Paso 3: Conectar y hacer push

GitHub te mostrará las instrucciones. Ejecuta en tu terminal:

```bash
# Conectar tu repo local con GitHub (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/cumpleNi.git

# Cambiar la rama a main
git branch -M main

# Hacer push a GitHub
git push -u origin main
```

## Paso 4: Configurar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, haz clic en **Pages**
4. En **Source**, selecciona:
   - **Deploy from a branch** → Cambia a **GitHub Actions**
5. GitHub automáticamente detectará el workflow que creamos

## Paso 5: Esperar el deploy automático

1. Ve a la pestaña **Actions** en tu repositorio
2. Verás un workflow llamado "Deploy to GitHub Pages"
3. Espera a que termine (toma 1-2 minutos)
4. Cuando veas el ✅ verde, tu app está en línea!

## Paso 6: Obtén tu URL

Una vez completado el deploy:

1. En **Settings > Pages**, verás tu URL
2. Será algo como: `https://TU_USUARIO.github.io/cumpleNi/`
3. ¡Esa es la URL que compartirás con tus amigos!

## 🎉 ¡Listo!

Ahora puedes:

1. **Crear una pizarra** desde la URL de GitHub Pages
2. **Compartir el ID** con tus amigos
3. **¡Todos pueden dibujar y dejar mensajes para Nicole!**

## 📝 Notas importantes

### La sala solo funciona mientras el host esté conectado
- La persona que crea la sala debe mantener la pestaña abierta
- Si el host cierra la pestaña, la sala se cierra para todos

### Los trazos NO persisten entre sesiones
- Cada vez que se crea una sala nueva, empieza desde cero
- Si quieres guardar el resultado, toma una captura de pantalla

### Para actualizaciones futuras
Si quieres mejorar la app y subir cambios:

```bash
# Hacer cambios en los archivos
git add .
git commit -m "Mejora: descripción de tus cambios"
git push
```

GitHub Actions automáticamente desplegará los cambios en 1-2 minutos.

## 🔧 Solución de problemas

### "Workflow no aparece en Actions"
- Ve a Settings > Actions > General
- Asegúrate de que **Allow all actions** esté seleccionado

### "Página en blanco después del deploy"
- Abre la consola del navegador (F12)
- Revisa si hay errores
- Verifica que los archivos estén en el repositorio

### "PeerJS no conecta"
- Asegúrate de que la URL sea `https://` (GitHub Pages usa HTTPS por defecto)
- Algunos navegadores requieren HTTPS para WebRTC

## 💡 Tip para la fiesta

1. **Crea la sala 10 minutos antes** de que empiece la fiesta virtual
2. **Comparte el ID** en el chat de Zoom/Meet/WhatsApp
3. **Pon la pizarra en una pantalla compartida** para que todos vean los mensajes en tiempo real
4. **Toma capturas** de los mejores momentos!

---

¡Que Nicole tenga un cumpleaños increíble! 🎂🎉 万若宁，生日快乐！
