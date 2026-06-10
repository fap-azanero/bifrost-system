package com.bifrost.system.service;

import com.bifrost.system.model.Usuario;
import com.bifrost.system.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mindrot.jbcrypt.BCrypt;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class UsuarioServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @InjectMocks
    private UsuarioService usuarioService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testLogin_Success() {
        Usuario mockUser = new Usuario();
        mockUser.setEmail("test@test.com");
        mockUser.setPassword(BCrypt.hashpw("password123", BCrypt.gensalt()));

        when(usuarioRepository.findByEmail("test@test.com")).thenReturn(Optional.of(mockUser));

        Optional<Usuario> result = usuarioService.login("test@test.com", "password123");

        assertTrue(result.isPresent());
        assertEquals("test@test.com", result.get().getEmail());
    }

    @Test
    void testLogin_Failure_WrongPassword() {
        Usuario mockUser = new Usuario();
        mockUser.setEmail("test@test.com");
        mockUser.setPassword(BCrypt.hashpw("password123", BCrypt.gensalt()));

        when(usuarioRepository.findByEmail("test@test.com")).thenReturn(Optional.of(mockUser));

        Optional<Usuario> result = usuarioService.login("test@test.com", "wrongpassword");

        assertFalse(result.isPresent());
    }

    @Test
    void testGuardarUsuario_HashPassword() {
        Usuario newUser = new Usuario();
        newUser.setEmail("new@test.com");
        newUser.setPassword("plain_password");

        when(usuarioRepository.save(any(Usuario.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Usuario savedUser = usuarioService.guardar(newUser);

        assertTrue(savedUser.getPassword().startsWith("$2a$"));
        assertNotEquals("plain_password", savedUser.getPassword());
        verify(usuarioRepository, times(1)).save(newUser);
    }
}
