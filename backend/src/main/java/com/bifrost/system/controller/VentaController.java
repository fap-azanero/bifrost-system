package com.bifrost.system.controller;

import com.bifrost.system.dto.VentaRequest;
import com.bifrost.system.model.*;
import com.bifrost.system.service.VentaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/ventas")
@CrossOrigin(origins = "http://localhost:5173")
public class VentaController {

    @Autowired
    private VentaService ventaService;

    @Autowired
    private com.bifrost.system.repository.VentaRepository ventaRepository;

    @GetMapping
    public List<Venta> listarTodas() {
        return ventaRepository.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "fecha"));
    }

    @GetMapping("/filtrar")
    public List<Venta> filtrarPorFecha(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        
        return ventaRepository.findByFechaBetweenOrderByFechaDesc(
                inicio.atStartOfDay(),
                fin.atTime(23, 59, 59));
    }

    @PostMapping
    public ResponseEntity<?> registrar(@RequestBody VentaRequest request) {
        try {
            Venta venta = new Venta();
            venta.setTotal(request.getTotal());
            venta.setMetodoPago(request.getMetodoPago());
            
            List<DetalleVenta> detalles = new ArrayList<>();
            for (VentaRequest.DetalleItem item : request.getItems()) {
                DetalleVenta d = new DetalleVenta();
                
                Producto p = new Producto(); p.setId(item.getProductoId());
                Talla t = new Talla(); t.setId(item.getTallaId());
                
                d.setProducto(p);
                d.setTalla(t);
                d.setCantidad(item.getCantidad());
                d.setPrecioUnitario(item.getPrecioUnitario());
                d.setSubtotal(item.getSubtotal());
                
                detalles.add(d);
            }

            Venta resultado = ventaService.registrarVenta(venta, detalles);
            return ResponseEntity.ok(resultado);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error al procesar la venta: " + e.getMessage());
        }
    }
}
