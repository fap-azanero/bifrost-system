package com.bifrost.system.service;

import com.bifrost.system.model.Venta;
import com.bifrost.system.model.DetalleVenta;
import com.bifrost.system.model.Inventario;
import com.bifrost.system.repository.VentaRepository;
import com.bifrost.system.repository.DetalleVentaRepository;
import com.bifrost.system.repository.InventarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class VentaService {

    @Autowired
    private VentaRepository ventaRepository;

    @Autowired
    private DetalleVentaRepository detalleVentaRepository;

    @Autowired
    private InventarioRepository inventarioRepository;

    @Transactional
    public Venta registrarVenta(Venta venta, List<DetalleVenta> detalles) {
        // 1. Guardar la cabecera de la venta
        Venta nuevaVenta = ventaRepository.save(venta);

        for (DetalleVenta detalle : detalles) {
            // 2. Buscar stock en inventario por producto y talla
            Inventario inv = inventarioRepository.findByProductoId(detalle.getProducto().getId())
                    .stream()
                    .filter(i -> i.getTalla().getId().equals(detalle.getTalla().getId()))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("No existe registro de inventario para este producto y talla"));

            // 3. Validar si hay stock suficiente
            if (inv.getStock() < detalle.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para el producto: " + detalle.getProducto().getNombre());
            }

            // 4. Restar stock
            inv.setStock(inv.getStock() - detalle.getCantidad());
            inventarioRepository.save(inv);

            // 5. Guardar el detalle
            detalle.setVenta(nuevaVenta);
            detalleVentaRepository.save(detalle);
        }

        return nuevaVenta;
    }
}
