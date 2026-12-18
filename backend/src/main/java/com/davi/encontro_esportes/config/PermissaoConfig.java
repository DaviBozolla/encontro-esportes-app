package com.davi.encontro_esportes.config;

import org.springframework.http.HttpStatus;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;

public class PermissaoConfig {

    public static void garantirDono(Long usuarioId, Jwt jwt) {
        if (!usuarioId.toString().equals(jwt.getSubject())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Você só pode alterar sua própria conta");
        }
    }
}
