package com.example.biblioteca;

import com.example.biblioteca.controller.LibroController;
import com.example.biblioteca.entities.Autor;
import com.example.biblioteca.entities.Libro;
import com.example.biblioteca.repository.LibroRepository;
import com.example.biblioteca.services.LibroService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

import java.util.ArrayList;
import java.util.List;

@ExtendWith(MockitoExtension.class)
public class LibroControllerTest {

    @InjectMocks
    private LibroController libroController;

    @Mock
    private LibroService libroService;

    @BeforeEach
    public void setUp(){
        MockitoAnnotations.openMocks(this);

    }
    @Test

    public void testGetAllLibros(){
        Autor autor1 = new Autor(1L,"nombre1", "Pais1");
        List<Libro> libros = new ArrayList<>();
        libros.add(new Libro(1l,"Titulo1", "categoria1", true, autor1));
        libros.add(new Libro(2l,"Titulo2", "categoria2", true, autor1));

        when(libroService.findAll()).thenReturn(libros);

        List<Libro> resultado = libroController.getAllLibros();

        assertEquals(2, resultado.size());
        verify(libroService, times(1)).findAll();


    }
}

