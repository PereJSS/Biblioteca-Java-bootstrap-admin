package com.example.biblioteca.controller;

import com.example.biblioteca.entities.Libro;
import com.example.biblioteca.services.LibroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin("*")
@RequestMapping("/api/libros")
@RestController
public class LibroController {

    @Autowired
    private LibroService libroservice;

    @GetMapping
    public List<Libro> getAllLibros(){
        return libroservice.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Libro> getLibroById(@PathVariable Long id){
        return libroservice.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @PostMapping
    public Libro crearLibro(@RequestBody Libro libro){
        return libroservice.save(libro);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLibro(@PathVariable  Long id){
        libroservice.deleteById(id);
        return ResponseEntity.noContent().build();

    }

    @PutMapping("/{id}")
    public ResponseEntity<Libro> updateLibro(@PathVariable  Long id, @RequestBody Libro libro){
       return libroservice.findById(id)
               .map(existingLibro->{
                   libro.setId(existingLibro.getId());
                   return ResponseEntity.ok(libroservice.save(libro));
               })
               .orElse(ResponseEntity.notFound().build());
    }
    @GetMapping("/autor/{idAutor}")
    public List<Libro> getLibrosByAutor(@PathVariable Long idAutor){
        return libroservice.findByAutorId(idAutor);
    }

    @GetMapping("/categorias")
    public List<String> getCategorias(){
        return libroservice.findDistinctCategories();
    }
    @GetMapping("/categrias/{categoria}")
    public List<Libro> getLibrosByCategoria(@PathVariable String categoria){
        return libroservice.findByCategoria(categoria);
    }

}
