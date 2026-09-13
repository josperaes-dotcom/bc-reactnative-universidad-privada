# Semana 01 — App de Tarjetas: Oferta Académica (Universidad Privada)

Entrega semanal para `bc-reactnative`
(ver especificación: [bc-reactnative/bootcamp/week-01-core_components_y_flexbox/3-proyecto/README.md](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-01-core_components_y_flexbox/3-proyecto/README.md)).

## Dominio asignado

**Universidad privada** — cada tarjeta representa un `Course` (curso de la
oferta académica), con: nombre, programa académico, docente titular,
créditos e imagen.

## Cómo correr el proyecto

```bash
pnpm install
pnpm start        # abre Expo Dev Tools — escanea el QR con Expo Go
pnpm android       # o abre directo en emulador Android
pnpm ios           # o abre directo en simulador iOS
```

## Estructura

```
src/
├── types/index.ts        # interfaz Course
├── data/mockData.ts       # 5 cursos de ejemplo
├── components/CourseCard.tsx  # tarjeta reutilizable (imagen, nombre, programa, docente, créditos)
└── screens/HomeScreen.tsx      # header "Universidad Privada" + lista de tarjetas
App.tsx
```

## Requisitos cubiertos

- Pantalla principal con `ScrollView` y 5 tarjetas (mínimo pedido: 3).
- Cada tarjeta: imagen, dos textos con estilos distintos (nombre y programa),
  y una acción `Pressable` con feedback visual (opacidad al presionar) que
  muestra el detalle del curso.
- Header con el nombre del dominio ("Universidad Privada").
- Estilos únicamente con `StyleSheet.create` — sin estilos inline.
- Sin `position: 'absolute'` y sin librerías de UI externas — solo Flexbox
  y componentes nativos de React Native.
- TypeScript con interfaces explícitas para `Course`.
