package com.bifrost.system.repository;

import com.bifrost.system.model.Inventario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

public interface InventarioRepository extends JpaRepository<Inventario, Integer> {
    
    List<Inventario> findByProductoId(Integer productoId);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM Inventario i WHERE i.producto.id = ?1")
    void deleteByProductoId(Integer productoId);

    @Query("SELECT i.producto.id FROM Inventario i GROUP BY i.producto.id HAVING SUM(i.stock) <= MIN(i.producto.stockMinimoGlobal)")
    List<Integer> findIdsProductosConStockBajo();
}
