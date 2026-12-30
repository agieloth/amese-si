package com.amese.amesesi.common.exception;

/** Opération incompatible avec l'état des données : traduite en réponse HTTP 409. */
public class ConflictException extends RuntimeException {

    public ConflictException(String message) {
        super(message);
    }
}