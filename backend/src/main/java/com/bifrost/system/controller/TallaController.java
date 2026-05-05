package com.bifrost.system.controller;

import com.bifrost.system.model.Talla;
import com.bifrost.system.repository.TallaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tallas")
@CrossOrigin(origins = "http://localhost:5173")
public class TallaController {

    @Autowired
    private TallaRepository tallaRepository;

    @GetMapping
    public List<Talla> listar() {
        return tallaRepository.findAll();
    }
}
