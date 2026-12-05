# Banco XYZ

Aplicación de demo

## Empezar

1. Instalar dependencias

   ```bash
   yarn install
   ```

2. Correr la aplicación

   ```bash
   npx expo start
   ```

## Correr tests

```bash
yarn tests
```

## Consideraciones:

- Los usuarios son 3 y fijos, no hay flujo para registrarse
- La información de la sesión se preserva al cerrar la aplicación
- La inforamción de las transferencias tiene un estado "inicial" el cual puede modificarse durante la vida de la app, al reiniciar la app el estado inicial se restaura
- Se agregó delay en la llamada de endpoints para simular estados de carga
- Agregué una propiedad `id` a los items de transferencias (endpoint `GET /transferlist`) que no estaba en las especificaciones, únicamente para poder usarlo como key de los `TransferItem` de forma cómoda

## Usuarios disponibles

| Nombre          | Documento (destino para transferir) | Email            | Contraseña | Balance inicial | Moneda |
| --------------- | ----------------------------------- | ---------------- | ---------- | --------------- | ------ |
| Miguel Barrios  | miguel123                           | miguelb@mail.com | 123456     | 4523            | UYU    |
| Jorge Acosta    | jorge123                            | jorgea@mail.com  | 123456     | 2100            | USD    |
| Maria Rodriguez | maria123                            | mariar@mail.com  | 123456     | 9999            | BRL    |

## Pantallas:

### Login

![pantalla de inicio de sesión](docs/login.png)

### Inicio

![pantalla de inicio](docs/home.png)

### Lista de transferencias

![pantalla de lista de transferencias](docs/transfers-list.png)

### Formulario para nueva transferencia

![pantalla con el formulario para nueva transferencia](docs/transfer-form-screen.png)

### Modal de filtros (hacer click en el icono al final de la barra de búsqueda)

![modal de filtros](docs/filters-modal.png)
