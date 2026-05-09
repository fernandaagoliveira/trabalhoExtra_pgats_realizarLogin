import { realizarLogin } from "../src/realizarLogin.js";
import assert from 'node:assert';

describe('Testes para função tentativas de realizar login', function(){
    it('Validar que login é realizado com sucesso com credenciais válidas', function(){
        const retornoDaFuncao = realizarLogin('fer@example.com', 'senhaOk123');
        assert.equal(retornoDaFuncao, 'Login realizado com sucesso');
    });

    it('Validar que o login está expirado', function(){
        const retornoDaFuncao = realizarLogin ('antonio@example.com', 'senhaOk123');
        assert.equal(retornoDaFuncao, 'Renove suas credenciais');

    });

    it('Validar que o login está incorreto', function(){
        const retornoDaFuncao = realizarLogin ('marli@example.com', 'senhaErrada');
        assert.equal(retornoDaFuncao, 'Credenciais estão incorretas');

    });

    it('Validar que apresenta mensagem quando o usuário não é encontrado', function(){
        const retornoDaFuncao = realizarLogin ('usuárioSemLogin@example.com', 'senhaOk123');
        assert.equal(retornoDaFuncao, 'Credenciais estão incorretas');
    })
});