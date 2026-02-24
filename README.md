# Nombre del proyecto: "Carrito de compras"
## Descripción
Un carrito de compras, el cual simula una tienda de ropa virtual donde puedes agregar productos a un carrito de compras, con un apartado de descuento donde si metes la palabra "adso" se aplicará un 10% de descuento, con botones para eliminar productos y una vez le des a "pagar" todo el carrito se vaciará completamente.

## 1. Cómo ejecutar el proyecto
Para ejecutar el proyecto, lo primero que debemos hacer es tener el repositorio clonado. Una vez clonado en **Visual Studio Code**, hay una opción abajo a la derecha llamada **"Go Live"**.
![Go live](assets/docs/GoLive.png) > **Nota:** Es necesario tener instalada la extensión "Live Server" en VS Code para ver este botón.

## 2. Cómo correr las pruebas
Para correr las pruebas, lo primero es abrir el terminar, arriba a la izquiera hay un apartado llamado **"Terminal"** ![Terminal](assets/docs/Terminal.png) **(O presionando Ctrl+Mayús+Ñ)** Posteriormente se abrirá una nueva opción llamada **"Nuevo Terminal"** ![Nuevo Terminal](assets/docs/Terminal.png). Una vez el terminal esté abierto escribiremos en él el siguiente comando **npm test** ![npmTest](assets/docs/npm%20test.png). El sistema comenzará hacer las pruebas soltando al final un mensaje exitoso ![MensajeExitoso](assets/docs/Exito.png).

## 3. Cómo generar el reporte de cobertura
Para generar el reporte de cobertura hay 2 formas, la primera que es corriendo las pruebas, cuando sale el mensaje exitoso, sale una tabla donde está la cobertura, la segunda forma es ir a la carpeta raíz del proyecto y entrar a la carpeta llamada **"coverange"** ![coverange](assets/docs/coverange.png). Una vez dentro, entramos a la carpeta llamada **"lcov-report"** ![Icov-report](assets/docs/Icov%20report.png). Una vez ahí, daremos doble click en el archivo llamado **"index"** ![index](assets/docs/index.png). Al darle doble click se abrirá el navegador predeterminado y allí verás el rango de cobertura ![img](assets/docs/web.png).

## 4. Breve explicación de jsdom
jsdom es una biblioteca que emula un entorno de navegador dentro de Node.js. Como las pruebas de este proyecto se ejecutan en la terminal (fuera de un navegador real), necesitamos una herramienta que "simule" el DOM (Document Object Model) para que el código funcione correctamente durante el testeo.

## 5. Reflexión sobre qué partes fueron más difíciles de cubrir
La parte más difícil fue hacer los test, tuve algunas dificultades con el dom pero sigue siendo algo en lo que tenía más experiencia, pero con las pruebas tuve algunas dificultades, tuve que separar la lógica a una carpeta aparte porque me estaba dando error y investigar un poco sobre el coverange porque no lo entendía del todo, con práctica estoy seguro que las cosas se volverán más fáciles