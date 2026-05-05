package com.bifrost.system.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "inventario", uniqueConstraints = {@UniqueConstraint(columnNames = {"producto_id", "talla_id"})})
@Data
public class Inventario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "producto_id")
    private Producto producto;

    @ManyToOne
    @JoinColumn(name = "talla_id")
    private Talla talla;

    @Column(nullable = false)
    private Integer stock = 0;

    @Column(name = "alerta_minima")
    private Integer alertaMinima = 5;
}
