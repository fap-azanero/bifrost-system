package com.bifrost.system.controller;

import com.bifrost.system.model.Producto;
import com.bifrost.system.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    @Autowired
    private com.bifrost.system.repository.InventarioRepository inventarioRepository;

    @GetMapping
    public List<Producto> listar() {
        return productoService.listarTodos();
    }

    @PostMapping
    public Producto guardar(@RequestBody Producto producto) {
        return productoService.guardar(producto);
    }

    @DeleteMapping("/{id}")
    @jakarta.transaction.Transactional
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        try {
            // 1. Borrar inventario primero
            inventarioRepository.deleteByProductoId(id);
            // 2. Borrar el producto
            productoService.eliminar(id);
            return ResponseEntity.ok("Producto eliminado con éxito");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error al eliminar producto: " + e.getMessage());
        }
    }
}
