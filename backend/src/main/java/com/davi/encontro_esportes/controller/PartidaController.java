package com.davi.encontro_esportes.controller;

import com.davi.encontro_esportes.config.PermissaoConfig;
import com.davi.encontro_esportes.dto.CriarPartidaRequest;
import com.davi.encontro_esportes.dto.PartidaResponse;
import com.davi.encontro_esportes.dto.UsuarioResponse;
import com.davi.encontro_esportes.service.PartidaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class PartidaController {

    private final PartidaService partidaService;

    @PostMapping("/usuarios/{usuarioId}/partidas")
    public ResponseEntity<PartidaResponse> criarPartida(@PathVariable Long usuarioId, @AuthenticationPrincipal Jwt jwt,
                                                        @Valid @RequestBody CriarPartidaRequest request) {
        PermissaoConfig.garantirDono(usuarioId, jwt);
        PartidaResponse partida = partidaService.criar(usuarioId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(partida);
    }

    @DeleteMapping("/usuarios/{usuarioId}/partidas/{partidaId}")
    public ResponseEntity<Void> cancelarPartida(@PathVariable Long usuarioId, @PathVariable Long partidaId,
                                                @AuthenticationPrincipal Jwt jwt) {
        PermissaoConfig.garantirDono(usuarioId, jwt);
        partidaService.cancelar(usuarioId, partidaId);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    @PostMapping("/partidas/{partidaId}/participantes/{usuarioId}")
    public ResponseEntity<PartidaResponse> entrarPartida(@PathVariable Long usuarioId, @PathVariable Long partidaId,
                                                         @AuthenticationPrincipal Jwt jwt) {
        PermissaoConfig.garantirDono(usuarioId, jwt);
        PartidaResponse entrarPartida = partidaService.entrar(usuarioId, partidaId);
        return ResponseEntity.status(HttpStatus.CREATED).body(entrarPartida);
    }

    @DeleteMapping("/partidas/{partidaId}/participantes/{usuarioId}")
    public ResponseEntity<Void> sairPartida(@PathVariable Long usuarioId, @PathVariable Long partidaId,
                                            @AuthenticationPrincipal Jwt jwt) {
        PermissaoConfig.garantirDono(usuarioId, jwt);
        partidaService.sair(usuarioId, partidaId);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    @GetMapping("/partidas/{partidaId}/participantes")
    public ResponseEntity<List<UsuarioResponse>> listarParticipantes(@PathVariable Long partidaId) {
        List<UsuarioResponse> participantes = partidaService.listarParticipantes(partidaId);
        return ResponseEntity.status(HttpStatus.OK).body(participantes);
    }

    @GetMapping("/usuarios/{usuarioId}/partidas")
    public ResponseEntity<List<PartidaResponse>> minhasPartidas(@PathVariable Long usuarioId) {
        List<PartidaResponse> partidas = partidaService.minhasPartidas(usuarioId);
        return ResponseEntity.status(HttpStatus.OK).body(partidas);
    }

    @GetMapping("/usuarios/{usuarioId}/feed")
    public ResponseEntity<List<PartidaResponse>> feed(@PathVariable Long usuarioId) {
        List<PartidaResponse> partidas = partidaService.feed(usuarioId);
        return ResponseEntity.status(HttpStatus.OK).body(partidas);
    }

    @GetMapping("/partidas/{partidaId}")
    public ResponseEntity<PartidaResponse> buscarPartida(@PathVariable Long partidaId) {
        PartidaResponse partida = partidaService.buscarPorId(partidaId);
        return ResponseEntity.status(HttpStatus.OK).body(partida);
    }
}
