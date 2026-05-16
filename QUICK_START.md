# 🐾 PawTitas Eco - Guía Rápida de Inicio

## 🚀 Iniciar el Proyecto

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`

### 3. Compilar para producción
```bash
npm run build
```

---

## 📱 Navegación

**Menu Principal:**
- 🏠 **Inicio** - Información y productos destacados
- 🛍️ **Productos** - Catálogo completo
- 🛒 **Carrito** - Tu compra
- 💬 **Chat** - Habla con vendedor
- 📊 **Dashboard** - Panel de vendedor

---

## 🎯 Características Implementadas

### ✅ Página de Inicio
- Hero section atractivo
- Información sobre PawTitas Eco
- Beneficios principales
- Búsqueda rápida
- Productos destacados

### ✅ Catálogo de Productos
- 6 productos diferentes
- Filtrar por categoría
- Tarjetas visualmente atractivas
- Stock visible
- Calificaciones

### ✅ Carrito de Compras
- Agregar/eliminar productos
- Cálculo automático de totales
- Resumen de compra
- Proceso de checkout

### ✅ Chat con Vendedor
- Conversación en tiempo real (simulada)
- Historial de mensajes
- Interfaz limpia

### ✅ Dashboard de Vendedor
- Estadísticas de ventas
- Gráfico semanal
- Órdenes recientes
- Estados de orden

### ✅ Header & Footer
- Navegación responsive
- Redes sociales
- Ubicación de tienda
- Horarios

---

## 🛠️ Tecnologías

- **React 19** - UI framework
- **Vite** - Build tool (⚡ súper rápido)
- **React Router v6** - Navegación
- **Tailwind CSS 4** - Estilos
- **DaisyUI** - Componentes UI bonitos

---

## 📂 Estructura del Proyecto

La arquitectura sigue el patrón de **capas (Layered Architecture)**:

```
Domain → Infrastructure → Application → UI
```

Para detalles completos, ver [ARCHITECTURE.md](ARCHITECTURE.md)

---

## 💾 Estado de la Aplicación

Todos los datos están **quemados** (hardcoded) en `src/infrastructure/services/`:

- ✅ Productos
- ✅ Órdenes
- ✅ Mensajes
- ✅ Vendedor

### Próximo: Conectar Base de Datos
Cambiar servicios para usar API real (Firebase, PostgreSQL, etc.)

---

## 🎨 Customización

### Cambiar Colores
Editar los gradientes en componentes o en `tailwind.config.js`

### Agregar Productos
Ir a `src/infrastructure/services/productService.js` y agregar a `MOCK_PRODUCTS`

### Cambiar Información de Tienda
`src/infrastructure/services/vendorService.js`

---

## 🐛 Troubleshooting

**Puerto 5173 ya en uso:**
```bash
npm run dev -- --port 5174
```

**Limpiar caché:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Eslint errores:**
```bash
npm run lint
```

---

## 📝 Próximos Pasos

1. Conectar base de datos
2. Implementar autenticación
3. Agregar pasarela de pagos
4. Notificaciones en tiempo real
5. Tests unitarios
6. Optimización SEO

---

## 👨‍💻 Desarrollador

Proyecto creado para **PawTitas Eco** - Pañales ecológicos para mascotas

---

## 📞 Soporte

**Email:** info@pawtitaseco.com
**WhatsApp:** +34 (555) 123-4567
**Instagram:** @pawtitaseco

