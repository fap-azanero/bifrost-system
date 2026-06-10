package com.bifrost.system.service;

import com.bifrost.system.model.Producto;
import com.bifrost.system.repository.ProductoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class ProductoServiceTest {

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private ProductoService productoService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGuardarProducto() {
        Producto p = new Producto();
        p.setCodigo("001");
        p.setNombre("Producto Test");

        when(productoRepository.save(any(Producto.class))).thenReturn(p);

        Producto result = productoService.guardar(p);

        assertNotNull(result);
        assertEquals("Producto Test", result.getNombre());
        verify(productoRepository, times(1)).save(p);
    }

    @Test
    void testListarTodos() {
        Producto p1 = new Producto();
        p1.setNombre("P1");
        Producto p2 = new Producto();
        p2.setNombre("P2");

        when(productoRepository.findAll()).thenReturn(Arrays.asList(p1, p2));

        List<Producto> list = productoService.listarTodos();

        assertEquals(2, list.size());
        verify(productoRepository, times(1)).findAll();
    }

    @Test
    void testEliminarProducto() {
        doNothing().when(productoRepository).deleteById(1);

        productoService.eliminar(1);

        verify(productoRepository, times(1)).deleteById(1);
    }
}
