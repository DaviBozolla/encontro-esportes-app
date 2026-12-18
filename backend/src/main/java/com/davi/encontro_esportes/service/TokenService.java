package com.davi.encontro_esportes.service;

import com.davi.encontro_esportes.entity.UsuarioEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class TokenService {

    private final JwtEncoder jwtEncoder;

    public String gerar(UsuarioEntity usuario) {
        Instant agora = Instant.now();

        JwtClaimsSet dados = JwtClaimsSet.builder()
                .issuer("encontro-esportes")                  // quem emitiu o crachá
                .issuedAt(agora)                              // quando foi emitido
                .expiresAt(agora.plus(2, ChronoUnit.HOURS))   // validade
                .subject(usuario.getId().toString())          // DE QUEM é o crachá
                .claim("nome", usuario.getNome())             // dado extra (pode ser lido por qualquer um!)
                .build();

        JwsHeader cabecalho = JwsHeader.with(MacAlgorithm.HS256).build();

        return jwtEncoder.encode(JwtEncoderParameters.from(cabecalho, dados)).getTokenValue();
    }
}
