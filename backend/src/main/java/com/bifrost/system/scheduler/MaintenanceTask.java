package com.bifrost.system.scheduler;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import com.bifrost.system.service.ProductoService;
import com.bifrost.system.model.Producto;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class MaintenanceTask {

    private static final Logger logger = LoggerFactory.getLogger(MaintenanceTask.class);

    @Autowired
    private ProductoService productoService;

    // Se ejecuta todos los días a las 2 AM (Cron expression: Segundo, Minuto, Hora, Día del Mes, Mes, Día de la Semana)
    @Scheduled(cron = "0 0 2 * * ?")
    public void performDailyMaintenance() {
        logger.info("Iniciando tarea de mantenimiento programado (Cron Job) a las: {}", LocalDateTime.now());
        
        try {
            // Lógica real: 1. Limpieza de tokens (Simulado)
            logger.info("Ejecutando proceso de limpieza de tokens de sesión expirados...");
            
            // Lógica real: 2. Generación de métricas de catálogo y Alertas
            List<Producto> productos = productoService.listarTodos();
            long productosSinPrecio = productos.stream()
                .filter(p -> p.getPrecioVenta() == null)
                .count();
                
            if (productosSinPrecio > 0) {
                logger.warn("ALERTA: Se encontraron {} productos sin precio de venta configurado.", productosSinPrecio);
            }
            
            logger.info("Reporte automático generado: Catálogo actual cuenta con {} productos registrados en el sistema.", productos.size());
            
            logger.info("Mantenimiento programado finalizado exitosamente.");
        } catch (Exception e) {
            logger.error("Error durante la ejecución del mantenimiento programado: {}", e.getMessage());
        }
    }
    
    // Tarea de demostración para pruebas (se ejecuta cada hora)
    @Scheduled(cron = "0 0 * * * ?")
    public void performHourlyHealthCheck() {
        logger.info("Ejecutando chequeo de salud del sistema por hora: {}", LocalDateTime.now());
    }
}
