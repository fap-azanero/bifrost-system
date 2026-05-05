package com.bifrost.system.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "tallas")
@Data
public class Talla {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true)
    private String nombre;
}
