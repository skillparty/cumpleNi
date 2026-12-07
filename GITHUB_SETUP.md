# 🔗 Pasos para Conectar con GitHub

## 📋 Resumen Rápido

```bash
# 1. Navega a la carpeta del proyecto
cd /Users/alejandrorollano/cumpleNi

# 2. Agrega el remoto de GitHub (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/cumpleNi.git

# 3. Verifica que esté conectado
git remote -v

# 4. Sube los archivos
git push -u origin main
```

---

## 🖥️ Paso a Paso con Capturas

### Paso 1: Ir a GitHub

1. Abre tu navegador
2. Ve a: **https://github.com/new**
3. Verás la página "Create a new repository"

### Paso 2: Configurar Repositorio

En la página de GitHub, llena:

```
Repository name: cumpleNi
Description: 🎂 Pizarra colaborativa para el cumpleaños de Nicole (万若宁)
Public: ✅ (importante para GitHub Pages)
Initialize with README: ❌ (NO marcar)
```

Haz clic en **"Create repository"**

### Paso 3: Copiar Comando

GitHub te mostrará algo como:

```bash
git remote add origin https://github.com/tu-usuario/cumpleNi.git
git branch -M main
git push -u origin main
```

### Paso 4: Ejecutar en Terminal

Abre tu terminal y ejecuta los comandos que te mostró GitHub.

Si ya hiciste `git init` como te indiqué, solo necesitas:

```bash
git remote add origin https://github.com/TU_USUARIO/cumpleNi.git
git push -u origin main
```

### Paso 5: Verificar Push

Deberías ver algo como:

```
Enumerating objects: 10, done.
Counting objects: 100% (10/10), done.
Writing objects: 100% (10/10), done.
remote: Resolving deltas: 100% (3/3), done.
To https://github.com/TU_USUARIO/cumpleNi.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

### Paso 6: Ir a Actions

1. En tu repositorio de GitHub, haz clic en la pestaña **"Actions"**
2. Verás un workflow llamado **"Deploy to GitHub Pages"**
3. Espera a que termine (círculo verde ✅)

### Paso 7: Configurar Pages

1. Ve a **Settings** (pestaña superior derecha)
2. En el menú izquierdo, haz clic en **Pages**
3. En **Source**, debería decir "Deploy from a branch"
4. Cámbialo a **GitHub Actions**

### Paso 8: ¡Listo!

Después de que el workflow termine:

1. En Settings > Pages verás tu URL
2. Será algo como: `https://TU_USUARIO.github.io/cumpleNi/`
3. ¡Abre esa URL en tu navegador!

---

## 🎉 Próximos Pasos

1. **Abre la URL de GitHub Pages**
2. **Crea una pizarra** (botón "Crear Pizarra de Cumpleaños")
3. **Copia el ID** que aparece arriba
4. **Comparte el ID** con tus amigos
5. **¡Empiecen a dibujar!**

---

## ❓ Problemas Comunes

### "Repository not found"
- Verifica que el nombre de usuario en la URL sea correcto
- Asegúrate de que el repositorio sea Público

### "Permission denied"
- Necesitas autenticarte con GitHub
- Usa: `git remote set-url origin https://TU_USUARIO@github.com/TU_USUARIO/cumpleNi.git`

### "Workflow no aparece"
- Ve a Settings > Actions > General
- Activa "Allow all actions"
- Recarga la página

### "Pages no despliega"
- Espera 2-3 minutos después del push
- Revisa la pestaña Actions para ver el estado

---

## 📞 ¿Necesitas Ayuda?

Si algo no funciona:

1. Revisa la consola del navegador (F12)
2. Verifica que todos los archivos estén en GitHub
3. Revisa el log del workflow en Actions

---

¡Éxito con el deploy! 🚀

万若宁，生日快乐！🎂
