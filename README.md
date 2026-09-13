# Semana 01 - App de tarjetas (Universidad privada)

Proyecto de la semana 1 de bc-reactnative. Especificación original acá:
[bc-reactnative/bootcamp/week-01-core_components_y_flexbox/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-01-core_components_y_flexbox/3-proyecto/README.md).

Es una sola pantalla con tarjetas de cursos de mi dominio (Universidad
privada). Cada tarjeta muestra el nombre del curso, el programa al que
pertenece, el docente y los créditos.

## Cómo correrlo

```
pnpm install
pnpm start
```

Y ahí sale el QR para abrirlo con Expo Go.

## Qué tiene

- 5 tarjetas (piden mínimo 3)
- Cada tarjeta con imagen, nombre y programa con estilos distintos
- Al tocar una tarjeta sale un alert con el detalle del curso (docente y
  créditos)
- Header con el nombre del dominio arriba
- Todos los estilos con StyleSheet.create, nada inline
- Sin position absolute, solo flexbox
- Todo tipado en TypeScript
