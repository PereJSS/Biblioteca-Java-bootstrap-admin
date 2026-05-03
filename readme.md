# Biblioteca API

API REST para gestionar una colección de libros y autores, desarrollada con **Spring Boot 4** y **Java 21**.

## Tecnologías

| Tecnología | Versión |
|---|---|
| Java | 21 LTS |
| Spring Boot | 4.0.6 |
| Spring Data JPA | (incluido) |
| MySQL | 8+ |
| Lombok | (incluido) |
| Maven | 3.9.14 (wrapper) |

---

## Requisitos previos

- JDK 21 o superior
- MySQL 8+
- Maven 3.9+ (o usar el wrapper incluido `./mvnw`)

---

## Configuración

1. Clona el repositorio:
   ```bash
   git clone https://github.com/PereJSS/Biblioteca-Java-bootstrap-admin.git
   cd Biblioteca-Java-bootstrap-admin
   ```

2. Crea la base de datos en MySQL:
   ```sql
   CREATE DATABASE biblioteca_db;
   ```

3. Configura las credenciales en `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/biblioteca_db
   spring.datasource.username=tu_usuario
   spring.datasource.password=tu_contraseña
   ```

4. Ejecuta la aplicación:
   ```bash
   ./mvnw spring-boot:run
   ```

La API quedará disponible en `http://localhost:8080`.

---

## Endpoints

### Libros

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/libros` | Devuelve todos los libros |
| `GET` | `/api/libros/{id}` | Devuelve un libro por ID (404 si no existe) |
| `GET` | `/api/libros/autor/{idAutor}` | Devuelve los libros de un autor |
| `GET` | `/api/libros/categorias` | Devuelve las categorías distintas |
| `POST` | `/api/libros` | Crea un nuevo libro |
| `PUT` | `/api/libros/{id}` | Actualiza un libro existente (404 si no existe) |
| `DELETE` | `/api/libros/{id}` | Elimina un libro (204 No Content) |

#### Ejemplo de cuerpo — `POST /api/libros`

```json
{
  "titulo": "Cien años de soledad",
  "categoria": "novela",
  "disponible": true,
  "autor": {
    "id": 1
  }
}
```

---

### Autores

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/autores` | Devuelve todos los autores |

#### Ejemplo de respuesta

```json
[
  {
    "id": 1,
    "nombre": "Gabriel García Márquez",
    "pais": "Colombia"
  }
]
```

---

## Tests

```bash
./mvnw test
```

Los tests usan H2 en memoria; no se necesita MySQL para ejecutarlos.

---

## Estructura del proyecto

```
src/
├── main/
│   ├── java/com/example/biblioteca/
│   │   ├── controller/      # LibroController, AutorController
│   │   ├── entities/        # Libro, Autor
│   │   ├── repository/      # LibroRepository, AutorRepository
│   │   └── services/        # LibroService, AutorService
│   └── resources/
│       ├── application.properties
│       └── static/          # Frontend estático (HTML/CSS/JS)
└── test/
    ├── java/                # Tests unitarios (JUnit 5 + Mockito)
    └── resources/
        └── application.properties  # Configuración H2 para tests
```

