package com.bifrost.system.repository;

import com.bifrost.system.model.Venta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public interface VentaRepository extends JpaRepository<Venta, Integer> {
    
    @Query("SELECT SUM(v.total) FROM Venta v WHERE v.fecha >= ?1")
    BigDecimal sumarTotalVentasDesde(LocalDateTime fecha);

    List<Venta> findByFechaAfter(LocalDateTime fecha);

    List<Venta> findByFechaBetweenOrderByFechaDesc(LocalDateTime inicio, LocalDateTime fin);
}
