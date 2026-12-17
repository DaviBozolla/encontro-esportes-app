package com.davi.encontro_esportes.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest (
        @NotBlank(message = "O email é obrigatório para efetuar o login")
        String email,

        @NotBlank(message = "A senha é obrigatória para efetuar o login")
        String senha
){}
