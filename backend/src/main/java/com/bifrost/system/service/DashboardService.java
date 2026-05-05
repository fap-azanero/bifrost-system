package com.bifrost.system.service;

import com.bifrost.system.dto.DashboardStats;
import com.bifrost.system.model.Venta;
import com.bifrost.system.repository.InventarioRepository;
import com.bifrost.system.repository.ProductoRepository;
import com.bifrost.system.repository.VentaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private InventarioRepository inventarioRepository;
    
    @Autowired
    private VentaRepository ventaRepository;

    // Aquí inyectaríamos el repositorio de ventas cuando lo creemos en el siguiente paso
    
    public DashboardStats obtenerEstadisticas() {
        DashboardStats stats = new DashboardStats();
        
        // Datos reales de la BD
        stats.setTotalProductos(productoRepository.count());
        
        // Contar productos donde SUM(stock) <= stockMinimoGlobal
        stats.setAlertasStock(inventarioRepository.findIdsProductosConStockBajo().size());
        
        // Calcular montos reales de ventas
        java.time.LocalDateTime hoyInicio = java.time.LocalDateTime.now().with(java.time.LocalTime.MIN);
        java.time.LocalDateTime mesInicio = java.time.LocalDateTime.now().withDayOfMonth(1).with(java.time.LocalTime.MIN);

        BigDecimal ventasHoy = ventaRepository.sumarTotalVentasDesde(hoyInicio);
        BigDecimal ventasMes = ventaRepository.sumarTotalVentasDesde(mesInicio);

        stats.setVentasHoy(ventasHoy != null ? ventasHoy : BigDecimal.ZERO);
        stats.setVentasMes(ventasMes != null ? ventasMes : BigDecimal.ZERO);

        // Generar datos para el gráfico de los últimos 7 días
        java.util.Map<String, BigDecimal> semanal = new java.util.LinkedHashMap<>();
        java.time.format.DateTimeFormatter formatter = java.time.format.DateTimeFormatter.ofPattern("dd/MM");
        
        java.time.LocalDateTime hace7Dias = java.time.LocalDateTime.now().minusDays(7).with(java.time.LocalTime.MIN);
        List<Venta> ventasSemana = ventaRepository.findByFechaAfter(hace7Dias);

        for (int i = 6; i >= 0; i--) {
            java.time.LocalDateTime dia = java.time.LocalDateTime.now().minusDays(i);
            String label = dia.format(formatter);
            
            BigDecimal totalDia = ventasSemana.stream()
                .filter(v -> v.getFecha().toLocalDate().equals(dia.toLocalDate()))
                .map(Venta::getTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
                
            semanal.put(label, totalDia);
        }
        stats.setVentasUltimaSemana(semanal);
        
        return stats;
    }
}
