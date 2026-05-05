package com.bifrost.system.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class VentaRequest {
    private String metodoPago;
    private BigDecimal total;
    private List<DetalleItem> items;

    @Data
    public static class DetalleItem {
        private Integer productoId;
        private Integer tallaId;
        private Integer cantidad;
        private BigDecimal precioUnitario;
        private BigDecimal subtotal;
    }
}
