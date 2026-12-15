package com.davi.encontro_esportes.service;

import com.davi.encontro_esportes.dto.CadastroUsuarioRequest;
import com.davi.encontro_esportes.entity.Genero;
import com.davi.encontro_esportes.entity.UsuarioEntity;
import com.davi.encontro_esportes.repository.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class UsuarioServiceTest {
    @Mock UsuarioRepository usuarioRepository;
    @Mock ConexaoRepository conexaoRepository;
    @Mock UsuarioEsporteRepository usuarioEsporteRepository;
    @Mock PartidaRepository partidaRepository;
    @Mock ParticipacaoRepository participacaoRepository;
    @Mock PasswordEncoder passwordEncoder;

    @InjectMocks UsuarioService usuarioService;

    @Test
    void cadastrarComEmailRepetidoDevolve409() {
        CadastroUsuarioRequest request = new CadastroUsuarioRequest(
                "Ana", LocalDate.of(2000, 2, 1), "Maringá",
                "ana@teste.com", "senha@123", Genero.FEMININO);
        when(usuarioRepository.existsByEmail("ana@teste.com")).thenReturn(true);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> usuarioService.cadastrar(request));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        verify(usuarioRepository, never()).save(any());
    }

    @Test
    void buscarPorIdInexistenteDevolve404() {
        when(usuarioRepository.findById(1L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> usuarioService.buscarPorId(1L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
    }

    @Test
    void cadastrarGuardaSenhaComHash() {
        CadastroUsuarioRequest request = new CadastroUsuarioRequest(
                "Ana", LocalDate.of(2000, 2, 1), "Maringá",
                "ana@test.com", "senha@123", Genero.FEMININO);
        when(passwordEncoder.encode("senha@123")).thenReturn("HASH_FALSO");
        when(usuarioRepository.save(any())).thenAnswer(chamada -> chamada.getArgument(0));

        usuarioService.cadastrar(request);

        ArgumentCaptor<UsuarioEntity> captor = ArgumentCaptor.forClass(UsuarioEntity.class);
        verify(usuarioRepository).save(captor.capture());
        UsuarioEntity salvo = captor.getValue();
        assertEquals("HASH_FALSO", salvo.getSenha());
    }
}
