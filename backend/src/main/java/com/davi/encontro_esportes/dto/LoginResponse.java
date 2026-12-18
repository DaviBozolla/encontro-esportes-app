package com.davi.encontro_esportes.dto;

public record LoginResponse(
        String token,
        Long id,
        String nome
) {}
