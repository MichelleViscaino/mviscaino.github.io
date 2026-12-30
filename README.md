# michelleviscaino.com

Página web académica, hecha con Jekyll y GitHub Pages. Cada cambio en `main` se publica solo en uno o dos minutos.

## Qué archivo editar

| Para cambiar | Archivo |
| --- | --- |
| Noticias | `_data/news.yml` |
| Publicaciones | `_data/publications.yml` |
| Áreas de investigación | `_data/research.yml` |
| Proyectos | `_data/projects.yml` |
| Estudiantes | `_data/students.yml` |
| Premios | `_data/awards.yml` |
| Texto de inicio, biografía y textos fijos | `_data/ui.yml` |
| Cursos y material de clases | `_data/courses.yml` y los PDF en `assets/teaching/` |
| Correo, menú y perfiles | `_config.yml` |
| Foto | `assets/img/michelle-viscaino.jpg` |
| Colores y letra | `assets/css/style.css` |
| Animación de puntos del inicio | `assets/js/points.js` |

Para agregar una noticia o un artículo, copia un bloque existente al inicio de la lista y cambia el texto. Respeta los espacios al inicio de cada línea.

## Inglés y español

La página está en inglés por defecto y en español en `/es/`. En los archivos de `_data`, los campos que terminan en `_es` son la versión en español (por ejemplo `title` y `title_es`). Si falta el texto en español de una noticia o de un estudiante, se muestra el de inglés.

## Verla en tu computador

```
bundle install
bundle exec jekyll serve
```

## Dominio

El archivo `CNAME` conecta la página con www.michelleviscaino.com. No lo borres ni lo cambies.
