package com.bifrost.system.repository;

import com.bifrost.system.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Integer> {
    List<Producto> findByMarca(String marca);
    List<Producto> findByNombreContainingIgnoreCase(String nombre);
}
