package com.bifrost.system.controller;

import com.bifrost.system.dto.BulkStockRequest;
import com.bifrost.system.model.Inventario;
import com.bifrost.system.repository.InventarioRepository;
import com.bifrost.system.repository.ProductoRepository;
import com.bifrost.system.repository.TallaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestMethod;
import java.util.List;

@RestController
@RequestMapping("/api/inventario")
@CrossOrigin(origins = "http://localhost:5173", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE, RequestMethod.PUT, RequestMethod.OPTIONS})
public class InventarioController {

    @Autowired
    private InventarioRepository inventarioRepository;
    
    @Autowired
    private ProductoRepository productoRepository;
    
    @Autowired
    private TallaRepository tallaRepository;

    @GetMapping
    public List<Inventario> listarTodo() {
        return inventarioRepository.findAll();
    }

    @PostMapping("/bulk")
    public ResponseEntity<?> bulkUpdate(@RequestBody BulkStockRequest request) {
        var producto = productoRepository.findById(request.getProductoId()).orElseThrow();
        
        if (request.getStockMinimoGlobal() != null) {
            producto.setStockMinimoGlobal(request.getStockMinimoGlobal());
            productoRepository.save(producto);
        }
        
        for (var item : request.getItems()) {
            var talla = tallaRepository.findById(item.getTallaId()).orElseThrow();
            
            Inventario inv = inventarioRepository.findByProductoId(producto.getId()).stream()
                    .filter(i -> i.getTalla().getId().equals(talla.getId()))
                    .findFirst()
                    .orElse(new Inventario());
            
            inv.setProducto(producto);
            inv.setTalla(talla);
            inv.setStock(item.getCantidad());
            inv.setAlertaMinima(producto.getStockMinimoGlobal()); 
            inventarioRepository.save(inv);
        }
        return ResponseEntity.ok("Inventario actualizado");
    }

    @GetMapping("/producto/{id}")
    public List<Inventario> listarPorProducto(@PathVariable Integer id) {
        return inventarioRepository.findByProductoId(id);
    }

    @DeleteMapping("/producto/{id}")
    public ResponseEntity<?> eliminarPorProducto(@PathVariable Integer id) {
        try {
            System.out.println("Intentando eliminar inventario del producto ID: " + id);
            inventarioRepository.deleteByProductoId(id);
            return ResponseEntity.ok("Registros eliminados");
        } catch (Exception e) {
            System.err.println("ERROR AL BORRAR: " + e.getMessage());
            return ResponseEntity.internalServerError().body("Error en el servidor: " + e.getMessage());
        }
    }
}
