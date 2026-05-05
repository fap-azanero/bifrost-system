package com.bifrost.system.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.Map;

@Data
public class DashboardStats {
    private long totalProductos;
    private long alertasStock;
    private BigDecimal ventasHoy;
    private BigDecimal ventasMes;
    private Map<String, BigDecimal> ventasUltimaSemana;
}
