const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
const { expect } = require('chai');

describe('Testar as funções de Gestão de Usuários', function(){
    it('Validar que posso adicionar um novo usuário na lista', function(){
        // 1. Adicionar um novo nome na lista de usuários
        //adicionarNovoUsuario('Maria');
        adicionarNovoUsuario({
            nome: 'Maria',
            email: 'maria@gmail.com'
        });
        
        // 2. Retornar a lista de usuários na caixa lista de usuários
        const listaDeUsuarios = retornarUsuarios();

        // 3. Comparar se o novo nome foi adicionado ao final da lista
        //expect(listaDeUsuarios.at(-1)).to.equal('Maria');

        expect(listaDeUsuarios.at(-1)).to.eql({
            nome: 'Maria',
            email: 'maria@gmail.com'
        });

    });

});