package com.bifrost.system.dto;

import lombok.Data;
import java.util.List;

@Data
public class BulkStockRequest {
    private Integer productoId;
    private Integer stockMinimoGlobal;
    private List<StockItem> items;

    @Data
    public static class StockItem {
        private Integer tallaId;
        private Integer cantidad;
    }
}
