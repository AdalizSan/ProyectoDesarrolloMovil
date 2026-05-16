# 🐾 PawTitas Eco - Estructura de Arquitectura de Capas

## 📋 Descripción General

PawTitas Eco es una plataforma de e-commerce especializada en pañales para mascotas, implementada con una **arquitectura de capas profesional** que separa claramente las responsabilidades.

## 🏗️ Estructura de Capas

### 1. **DOMAIN Layer** (`src/domain/`)
La capa más interna. Contiene la lógica de negocio pura, independiente de cualquier framework.

```
domain/
├── entities/          # Modelos de datos del dominio
│   ├── Product.js     # Entidad de producto
│   ├── Cart.js        # Carrito de compras
│   ├── Order.js       # Órdenes
│   ├── User.js        # Usuario
│   └── Message.js     # Mensajes de chat
└── usecases/         # Casos de uso (lógica de negocio)
    ├── GetProducts.js
    ├── CreateOrder.js
    ├── SendMessage.js
    └── GetSalesReport.js
```

**Responsabilidades:**
- Definir entidades del negocio
- Implementar reglas de negocio
- Usar casos de uso para operaciones complejas

---

### 2. **INFRASTRUCTURE Layer** (`src/infrastructure/`)
Implementa detalles técnicos y acceso a datos.

```
infrastructure/
├── services/         # Servicios que manejan datos (mocks por ahora)
│   ├── productService.js
│   ├── orderService.js
│   ├── chatService.js
│   └── vendorService.js
└── repositories/    # Patrón repository (interfaz entre domain y services)
    ├── productRepository.js
    ├── orderRepository.js
    └── chatRepository.js
```

**Responsabilidades:**
- Gestionar datos (simulados con arrays)
- Implementar patrones de acceso a datos
- Manejar comunicación con APIs (futuro)

---

### 3. **APPLICATION Layer** (`src/application/`)
Orquesta la interacción entre domain e infrastructure.

```
application/
└── context/
    └── AppContext.jsx  # Context global + reducers
```

**Responsabilidades:**
- Gestionar estado global de la aplicación
- Conectar casos de uso con la UI
- Manejar acciones del usuario

---

### 4. **UI Layer** (`src/ui/`)
Presentación y componentes React.

```
ui/
├── pages/           # Páginas/Vistas principales
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── Cart.jsx
│   ├── Chat.jsx
│   └── Dashboard.jsx
├── components/      # Componentes reutilizables
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── SearchBar.jsx
└── layouts/        # Layouts compartidos
    └── MainLayout.jsx
```

**Responsabilidades:**
- Renderizar la interfaz
- Capturar interacciones del usuario
- Consumir estado del contexto

---

## 🔄 Flujo de Datos

```
UI (React Components)
    ↓
Application (Context/Reducers)
    ↓
Domain (Usecases)
    ↓
Infrastructure (Repositories)
    ↓
Services (Datos Mock)
```

### Ejemplo: Agregar producto al carrito
```
ProductCard.jsx (onClick addToCart)
    ↓
AppContext (dispatch ADD_TO_CART)
    ↓
Domain/Cart (addItem)
    ↓
Update state in UI
```

---

## 📱 Páginas y Funcionalidades

### 🏠 **Home** (`/`)
- Información sobre PawTitas Eco
- Búsqueda de productos
- Productos destacados
- Call to action

### 🛍️ **Productos** (`/products`)
- Catálogo completo de pañales
- Filtrar por categoría
- Tarjetas bonitas con DaisyUI
- Agregar al carrito

### 🛒 **Carrito** (`/cart`)
- Ver productos seleccionados
- Modificar cantidades
- Calcular total
- Proceder al checkout

### 💬 **Chat** (`/chat`)
- Conversación con vendedor
- Historial de mensajes
- Interfaz de chat moderna

### 📊 **Dashboard** (`/dashboard`)
- Estadísticas de ventas
- Gráfico de ventas por día
- Órdenes recientes
- Estado de órdenes

---

## 🎨 UI/UX

- **Framework**: React 19 + Vite
- **Estilos**: Tailwind CSS 4
- **Componentes**: DaisyUI
- **Routing**: React Router v6

---

## 📦 Datos Mock

Todos los datos están quemados en `services/` para demostración:

- **6 Productos** de diferentes categorías
- **4 Órdenes** de ejemplo
- **4 Mensajes** de ejemplo
- **1 Vendedor** (PawTitas Eco)

---

## 🚀 Próximos Pasos (TODO)

- [ ] Conectar base de datos (Firebase/PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Pasarela de pagos
- [ ] Notificaciones en tiempo real
- [ ] Upload de imágenes
- [ ] Búsqueda avanzada
- [ ] Reviews y calificaciones
- [ ] Sistema de promociones

---

## 📁 Estructura Completa

```
pawtitasEco/
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── Product.js
│   │   │   ├── Cart.js
│   │   │   ├── Order.js
│   │   │   ├── User.js
│   │   │   └── Message.js
│   │   └── usecases/
│   │       ├── GetProducts.js
│   │       ├── CreateOrder.js
│   │       ├── SendMessage.js
│   │       └── GetSalesReport.js
│   ├── infrastructure/
│   │   ├── services/
│   │   │   ├── productService.js
│   │   │   ├── orderService.js
│   │   │   ├── chatService.js
│   │   │   └── vendorService.js
│   │   └── repositories/
│   │       ├── productRepository.js
│   │       ├── orderRepository.js
│   │       └── chatRepository.js
│   ├── application/
│   │   └── context/
│   │       └── AppContext.jsx
│   ├── ui/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Chat.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── SearchBar.jsx
│   │   └── layouts/
│   │       └── MainLayout.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── App.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## ✅ Ventajas de esta Arquitectura

✨ **Separación de responsabilidades** - Cada capa tiene un propósito claro
🔄 **Fácil de testear** - Lógica desacoplada de React
🔌 **Escalable** - Fácil agregar nuevas funcionalidades
♻️ **Reutilizable** - Componentes y servicios independientes
📚 **Mantenible** - Código organizado y predecible
🚀 **Future-proof** - Lista para migrar a API real

