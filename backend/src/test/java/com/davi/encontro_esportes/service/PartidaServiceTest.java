package com.davi.encontro_esportes.service;

import com.davi.encontro_esportes.entity.PartidaEntity;
import com.davi.encontro_esportes.entity.UsuarioEntity;
import com.davi.encontro_esportes.repository.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class PartidaServiceTest {
    @Mock PartidaRepository partidaRepository;
    @Mock ParticipacaoRepository participacaoRepository;
    @Mock UsuarioRepository usuarioRepository;
    @Mock EsporteRepository esporteRepository;

    @InjectMocks PartidaService partidaService;

    @Test
    void cancelarPorQuemNaoECriadorDevolve403() {
        UsuarioEntity criador = new UsuarioEntity();
        criador.setId(2L);

        PartidaEntity partida = new PartidaEntity();
        partida.setCriador(criador);

        when(partidaRepository.findById(10L)).thenReturn(Optional.of(partida));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> partidaService.cancelar(3L, 10L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verify(partidaRepository, never()).delete(any());
    }

    @Test
    void entrarEmPartidaLotadaDevolve409() {
        UsuarioEntity usuario = new UsuarioEntity();
        usuario.setId(1L);
        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));

        PartidaEntity partida = new PartidaEntity();
        partida.setId(20L);
        partida.setDataHora(LocalDateTime.now().plusDays(1));
        partida.setMaxParticipantes(10);
        when(partidaRepository.findById(20L)).thenReturn(Optional.of(partida));
        when(participacaoRepository.countByPartidaId(20L)).thenReturn(10L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> partidaService.entrar(usuario.getId(), partida.getId()));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        verify(participacaoRepository, never()).save(any());
    }
}
