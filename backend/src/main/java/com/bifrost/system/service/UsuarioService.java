package com.bifrost.system.service;

import com.bifrost.system.model.Usuario;
import com.bifrost.system.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.List;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Optional<Usuario> login(String email, String password) {
        return usuarioRepository.findByEmail(email)
                .filter(u -> {
                    try {
                        return org.mindrot.jbcrypt.BCrypt.checkpw(password, u.getPassword());
                    } catch (IllegalArgumentException e) {
                        // En caso de que el hash de la BD no sea válido (ej: texto plano de antes)
                        return false;
                    }
                });
    }

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    public Usuario guardar(Usuario usuario) {
        // Cifrar la contraseña si no está cifrada ya con BCrypt
        if (usuario.getPassword() != null && !usuario.getPassword().startsWith("$2a$")) {
            usuario.setPassword(org.mindrot.jbcrypt.BCrypt.hashpw(usuario.getPassword(), org.mindrot.jbcrypt.BCrypt.gensalt()));
        }
        return usuarioRepository.save(usuario);
    }

    public void eliminar(Long id) {
        usuarioRepository.deleteById(id);
    }
}
