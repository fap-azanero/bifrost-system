package com.bifrost.system.controller;

import com.bifrost.system.dto.VentaRequest;
import com.bifrost.system.model.*;
import com.bifrost.system.service.VentaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDate;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import java.io.ByteArrayOutputStream;
import org.apache.commons.lang3.StringUtils;
import com.google.common.collect.Lists;

@RestController
@RequestMapping("/api/ventas")
@CrossOrigin(origins = "http://localhost:5173")
public class VentaController {

    @Autowired
    private VentaService ventaService;

    @Autowired
    private com.bifrost.system.repository.VentaRepository ventaRepository;

    @GetMapping
    public List<Venta> listarTodas() {
        return ventaRepository.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "fecha"));
    }

    @GetMapping("/filtrar")
    public List<Venta> filtrarPorFecha(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        
        return ventaRepository.findByFechaBetweenOrderByFechaDesc(
                inicio.atStartOfDay(),
                fin.atTime(23, 59, 59));
    }

    @PostMapping
    public ResponseEntity<?> registrar(@RequestBody VentaRequest request) {
        try {
            Venta venta = new Venta();
            venta.setTotal(request.getTotal());
            venta.setMetodoPago(request.getMetodoPago());
            
            List<DetalleVenta> detalles = new ArrayList<>();
            for (VentaRequest.DetalleItem item : request.getItems()) {
                DetalleVenta d = new DetalleVenta();
                
                Producto p = new Producto(); p.setId(item.getProductoId());
                Talla t = new Talla(); t.setId(item.getTallaId());
                
                d.setProducto(p);
                d.setTalla(t);
                d.setCantidad(item.getCantidad());
                d.setPrecioUnitario(item.getPrecioUnitario());
                d.setSubtotal(item.getSubtotal());
                
                detalles.add(d);
            }

            Venta resultado = ventaService.registrarVenta(venta, detalles);
            return ResponseEntity.ok(resultado);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error al procesar la venta: " + e.getMessage());
        }
    }

    @GetMapping("/exportar")
    public ResponseEntity<byte[]> exportarVentasExcel() {
        try {
            // Obtenemos todas las ventas (usando Lists de Guava como demostración)
            List<Venta> ventas = Lists.newArrayList(ventaRepository.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "fecha")));
            
            Workbook workbook = new XSSFWorkbook();
            Sheet sheet = workbook.createSheet("Historial de Ventas");
            
            // Fila de encabezado
            Row headerRow = sheet.createRow(0);
            String[] columns = {"ID Venta", "Fecha", "Método de Pago", "Total", "Detalle de Productos"};
            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
                
                CellStyle style = workbook.createCellStyle();
                Font font = workbook.createFont();
                font.setBold(true);
                style.setFont(font);
                cell.setCellStyle(style);
            }
            
            int rowIdx = 1;
            for (Venta venta : ventas) {
                Row row = sheet.createRow(rowIdx++);
                
                row.createCell(0).setCellValue(venta.getId());
                row.createCell(1).setCellValue(venta.getFecha() != null ? venta.getFecha().toString() : "");
                
                // Usando StringUtils de Apache Commons Lang3 para asegurar que no sea null
                row.createCell(2).setCellValue(StringUtils.defaultIfBlank(venta.getMetodoPago() != null ? venta.getMetodoPago().name() : "", "N/A"));
                row.createCell(3).setCellValue(venta.getTotal().doubleValue());
                
                StringBuilder detallesStr = new StringBuilder();
                if (venta.getDetalles() != null) {
                    for (DetalleVenta det : venta.getDetalles()) {
                        String prodName = det.getProducto() != null ? det.getProducto().getNombre() : "Desconocido";
                        String tallaName = det.getTalla() != null ? det.getTalla().getNombre() : "?";
                        detallesStr.append(prodName).append(" (T").append(tallaName).append(") x").append(det.getCantidad()).append("; ");
                    }
                }
                row.createCell(4).setCellValue(detallesStr.toString());
            }
            
            for (int i = 0; i < columns.length; i++) {
                sheet.autoSizeColumn(i);
            }
            
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);
            workbook.close();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"));
            headers.setContentDispositionFormData("attachment", "historial_ventas.xlsx");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            
            return new ResponseEntity<>(out.toByteArray(), headers, HttpStatus.OK);
            
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
